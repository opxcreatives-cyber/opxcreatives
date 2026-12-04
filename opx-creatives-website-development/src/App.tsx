import { Suspense, lazy } from 'react';
import { RouterProvider, useRouter } from './lib/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Cursor } from './components/Cursor';

const Home = lazy(() => import('./pages/Home'));
const Work = lazy(() => import('./pages/Work'));
const Services = lazy(() => import('./pages/Services'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PAGES: Record<string, ReturnType<typeof lazy>> = {
  '/': Home,
  '/work': Work,
  '/services': Services,
  '/about': About,
  '/contact': Contact,
};

/** Page-transition curtain: covers the screen while the route swaps. */
function PageCurtain({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-50 bg-ink transition-transform duration-400 ease-expo ${active ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <span className="glow-line absolute inset-x-0 bottom-0" />
    </div>
  );
}

function Page() {
  const { route, transitioning } = useRouter();
  const Component = PAGES[route.path] ?? NotFound;
  return (
    <>
      <PageCurtain active={transitioning} />
      <main id="main" tabIndex={-1} key={route.path} className="page-enter outline-none">
        <Suspense fallback={<div className="min-h-[70svh]" />}>
          <Component />
        </Suspense>
      </main>
    </>
  );
}

export function App() {
  return (
    <RouterProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-neon focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:tracking-[0.18em] focus:text-ink focus:uppercase"
        onClick={(event) => {
          // Keep the hash router untouched: move focus instead of navigating.
          event.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <div className="noise" aria-hidden />
      <Cursor />
      <Navbar />
      <Page />
      <Footer />
    </RouterProvider>
  );
}

export default App;
