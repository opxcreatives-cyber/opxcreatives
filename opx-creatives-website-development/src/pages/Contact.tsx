import { useEffect, useRef, useState, type FormEvent } from 'react';
import { studio, SERVICE_OPTIONS } from '../data/studio';
import { PageHeader } from '../components/PageHeader';
import { ArrowUpRight, Magnetic, Reveal, SectionLabel } from '../components/ui';

type Values = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  description: string;
};
type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const DRAFT_KEY = 'opx-enquiry-draft';
const EMPTY: Values = { name: '', email: '', company: '', service: '', budget: '', description: '' };
const REQUIRED: Field[] = ['name', 'email', 'service', 'budget', 'description'];

const NEXT_STEPS = [
  { title: 'We read the brief', description: 'Every enquiry is read by the people who would actually do the work.' },
  { title: 'We reply with a plan', description: 'Scope, approach and timeline — in plain language, with no obligation.' },
  { title: 'We cut the first frame', description: 'Once the direction is agreed, the edit starts.' },
];

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = 'Please tell us your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'That email address does not look right.';
  if (!values.service) errors.service = 'Choose the service you need.';
  if (!values.budget) errors.budget = 'Choose a budget range.';
  if (values.description.trim().length < 20) errors.description = 'Add a few more words — at least 20 characters.';
  return errors;
}

function summaryText(values: Values): string {
  return [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Company: ${values.company || '—'}`,
    `Service: ${values.service}`,
    `Budget: ${values.budget}`,
    '',
    'Project description:',
    values.description,
  ].join('\n');
}

function mailto(values: Values): string {
  const subject = `Project enquiry: ${values.service} — ${values.name}`;
  return `mailto:${studio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText(values))}`;
}

function budgetLabel(range: string): string {
  return /^(under|\d)/i.test(range) ? `${studio.currency}${range}` : range;
}

function loadDraft(): Values {
  try {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved) return { ...EMPTY, ...(JSON.parse(saved) as Partial<Values>) };
  } catch {
    /* Storage unavailable (private mode, file://) — start fresh. */
  }
  return EMPTY;
}

export default function Contact() {
  const [values, setValues] = useState<Values>(loadDraft);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [delivery, setDelivery] = useState<'endpoint' | 'email' | null>(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Keep the draft so a half-written enquiry survives a refresh.
  useEffect(() => {
    if (status === 'sent') return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    } catch {
      /* Ignore storage errors. */
    }
  }, [values, status]);

  const update = (field: Field, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  };

  const blur = (field: Field) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched(Object.fromEntries(REQUIRED.map((field) => [field, true])));

    const firstInvalid = REQUIRED.find((field) => nextErrors[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus('submitting');
    try {
      if (studio.formEndpoint) {
        const response = await fetch(studio.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!response.ok) throw new Error(`The form endpoint responded with ${response.status}`);
        setDelivery('endpoint');
      } else {
        // No endpoint configured: hand the enquiry to the visitor's mail app.
        window.location.href = mailto(values);
        setDelivery('email');
      }
      setStatus('sent');
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* Ignore. */
      }
    } catch (error) {
      console.error('[OPX] Enquiry could not be sent.', error);
      setStatus('error');
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus('idle');
    setDelivery(null);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText(values));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* Clipboard blocked — the email button still works. */
    }
  };

  const errorFor = (field: Field) => (touched[field] ? errors[field] : undefined);

  return (
    <>
      <PageHeader
        label="Contact"
        title={
          <>
            Start a <span className="text-neon-gradient">project.</span>
          </>
        }
      >
        <p className="body-lg">Tell us what you are making. The more specific the brief, the more useful our first reply will be.</p>
      </PageHeader>

      <section className="pb-24 md:pb-32" aria-labelledby="enquiry-heading">
        <div className="container-x">
          <div className="grid gap-14 border-t border-white/8 pt-12 lg:grid-cols-12 lg:pt-16">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 id="enquiry-heading" className="label text-neon">
                  Project enquiry
                </h2>
              </Reveal>

              {status === 'sent' ? (
                <div className="card mt-6 p-8 sm:p-10" role="status" aria-live="polite">
                  <p className="label text-neon">{delivery === 'endpoint' ? 'Sent' : 'Ready to send'}</p>
                  <h3 className="display-md mt-4 uppercase text-white">
                    {delivery === 'endpoint' ? 'Thank you — we have your brief.' : 'Your email app is opening.'}
                  </h3>
                  <p className="body-lg mt-4">
                    {delivery === 'endpoint'
                      ? 'We will read it and reply with clear next steps.'
                      : 'Your enquiry has been prepared as an email. If no mail window opened, use the buttons below — nothing has been lost.'}
                  </p>

                  <dl className="mt-8 grid gap-5 border-t border-white/8 pt-6 sm:grid-cols-2">
                    <div>
                      <dt className="label">Name</dt>
                      <dd className="mt-2 text-sm text-white">{values.name}</dd>
                    </div>
                    <div>
                      <dt className="label">Email</dt>
                      <dd className="mt-2 text-sm text-white">{values.email}</dd>
                    </div>
                    <div>
                      <dt className="label">Service</dt>
                      <dd className="mt-2 text-sm text-white">{values.service}</dd>
                    </div>
                    <div>
                      <dt className="label">Budget</dt>
                      <dd className="mt-2 text-sm text-white">{budgetLabel(values.budget)}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="label">Project</dt>
                      <dd className="mt-2 whitespace-pre-line text-sm leading-relaxed text-white/85">{values.description}</dd>
                    </div>
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a href={mailto(values)} className="btn btn-neon">
                      Open in email app
                      <ArrowUpRight />
                    </a>
                    <button type="button" onClick={copy} className="btn btn-ghost">
                      {copied ? 'Copied' : 'Copy enquiry'}
                    </button>
                    <button type="button" onClick={reset} className="link-editorial">
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-8 space-y-7">
                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="label block text-white/80">
                        Name <span className="text-neon">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        className="input mt-3"
                        placeholder="Your name"
                        value={values.name}
                        onChange={(event) => update('name', event.target.value)}
                        onBlur={() => blur('name')}
                        aria-invalid={Boolean(errorFor('name'))}
                        aria-describedby={errorFor('name') ? 'name-error' : undefined}
                      />
                      {errorFor('name') ? (
                        <p id="name-error" className="field-error mt-2" role="alert">
                          {errorFor('name')}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="email" className="label block text-white/80">
                        Email <span className="text-neon">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        className="input mt-3"
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={(event) => update('email', event.target.value)}
                        onBlur={() => blur('email')}
                        aria-invalid={Boolean(errorFor('email'))}
                        aria-describedby={errorFor('email') ? 'email-error' : undefined}
                      />
                      {errorFor('email') ? (
                        <p id="email-error" className="field-error mt-2" role="alert">
                          {errorFor('email')}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="company" className="label block text-white/80">
                        Company <span className="text-white/60">optional</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        className="input mt-3"
                        placeholder="Brand, agency or project"
                        value={values.company}
                        onChange={(event) => update('company', event.target.value)}
                      />
                    </div>

                    <div>
                      <label htmlFor="service" className="label block text-white/80">
                        Required service <span className="text-neon">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        className="input mt-3"
                        value={values.service}
                        onChange={(event) => update('service', event.target.value)}
                        onBlur={() => blur('service')}
                        aria-invalid={Boolean(errorFor('service'))}
                        aria-describedby={errorFor('service') ? 'service-error' : undefined}
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errorFor('service') ? (
                        <p id="service-error" className="field-error mt-2" role="alert">
                          {errorFor('service')}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <fieldset>
                    <legend className="label text-white/80">
                      Budget range <span className="text-neon">*</span>
                    </legend>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {studio.budgetRanges.map((range) => (
                        <label key={range} className="cursor-pointer">
                          <input
                            type="radio"
                            name="budget"
                            value={range}
                            checked={values.budget === range}
                            onChange={() => update('budget', range)}
                            onBlur={() => blur('budget')}
                            className="peer sr-only"
                          />
                          <span className="chip block peer-checked:border-neon peer-checked:bg-neon peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-neon">
                            {budgetLabel(range)}
                          </span>
                        </label>
                      ))}
                    </div>
                    {errorFor('budget') ? (
                      <p id="budget-error" className="field-error mt-2" role="alert">
                        {errorFor('budget')}
                      </p>
                    ) : null}
                  </fieldset>

                  <div>
                    <label htmlFor="description" className="label block text-white/80">
                      Project description <span className="text-neon">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      className="input mt-3"
                      placeholder="What are you making, who is it for, and when does it need to be live? Links to footage, references or a deck are welcome."
                      value={values.description}
                      onChange={(event) => update('description', event.target.value)}
                      onBlur={() => blur('description')}
                      aria-invalid={Boolean(errorFor('description'))}
                      aria-describedby={errorFor('description') ? 'description-error' : 'description-hint'}
                    />
                    {errorFor('description') ? (
                      <p id="description-error" className="field-error mt-2" role="alert">
                        {errorFor('description')}
                      </p>
                    ) : (
                      <p id="description-hint" className="label mt-2.5 text-[0.6rem]">
                        At least a couple of sentences.
                      </p>
                    )}
                  </div>

                  {status === 'error' ? (
                    <p className="field-error" role="alert">
                      Something went wrong while sending. Please try again, or email us directly at{' '}
                      <a href={`mailto:${studio.email}`} className="underline">
                        {studio.email}
                      </a>
                      .
                    </p>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <Magnetic>
                      <button type="submit" className="btn btn-neon w-full sm:w-auto" disabled={status === 'submitting'}>
                        {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
                        <ArrowUpRight />
                      </button>
                    </Magnetic>
                    <p className="label text-[0.6rem]">
                      <span className="text-neon">*</span> Required
                    </p>
                  </div>
                </form>
              )}
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <Reveal delay={120}>
                <SectionLabel index="Next">What happens next</SectionLabel>
                <ol className="mt-8 space-y-7">
                  {NEXT_STEPS.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-neon/40 font-mono text-[0.62rem] text-neon">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-medium text-white">{step.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-mute">{step.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal delay={200} className="mt-10 border-t border-white/8 pt-8">
                <p className="label">Prefer email?</p>
                <a
                  href={`mailto:${studio.email}`}
                  className="group mt-4 inline-flex items-center gap-2 text-lg font-medium text-white transition-colors hover:text-neon"
                >
                  {studio.email}
                  <ArrowUpRight className="transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <p className="mt-3 text-sm leading-relaxed text-mute">{studio.responseNote}</p>
                {studio.location ? <p className="label mt-4">{studio.location}</p> : null}
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
