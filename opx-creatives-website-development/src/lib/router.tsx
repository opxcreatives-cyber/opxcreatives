/**
 * Tiny hash router.
 *
 * Hash URLs are used on purpose: the site works when index.html is opened
 * from a folder, a static host, or a sub-path — no server rewrite rules.
 *
 *   #/            home
 *   #/work        work
 *   #/services    services
 *   #/about       about
 *   #/contact     contact
 *   #/?s=showcase home, scrolled to the section with id="showcase"
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

export type Route = { path: string; section: string | null };

export const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: "OPX CREATIVES — Creative Production Studio | We Don't Follow Trends. We Edit Them.",
    description:
      'OPX Creatives turns ideas into impactful visuals through creative storytelling, strategic editing and motion design. Video editing, motion graphics, UGC ads, podcasts and social content.',
  },
  '/work': {
    title: 'Work — OPX CREATIVES',
    description: 'Selected work from OPX Creatives: brand films, content, motion and commercials.',
  },
  '/services': {
    title: 'Services — OPX CREATIVES',
    description:
      'Video editing, short-form production, long-form editing, motion graphics, UGC ads, podcast editing, social content and creative strategy.',
  },
  '/about': {
    title: 'About — OPX CREATIVES',
    description: 'Create. Edit. Inspire. The creative philosophy and working approach behind OPX Creatives.',
  },
  '/contact': {
    title: 'Contact — OPX CREATIVES',
    description: 'Start a project with OPX Creatives. Tell us what you are making and we will tell you how to make it matter.',
  },
  '/404': {
    title: 'Page not found — OPX CREATIVES',
    description: 'The page you were looking for does not exist.',
  },
};

const KNOWN = ['/', '/work', '/services', '/about', '/contact'];

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  let path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  const section = new URLSearchParams(queryPart || '').get('s');
  return { path: KNOWN.includes(path) ? path : '/404', section };
}

type RouterValue = {
  route: Route;
  /** Navigate with the page-transition curtain. */
  go: (to: string) => void;
  /** True while the curtain is covering the screen. */
  transitioning: boolean;
};

const RouterContext = createContext<RouterValue>({ route: { path: '/', section: null }, go: () => {}, transitioning: false });

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  const [transitioning, setTransitioning] = useState(false);
  const timers = useRef<number[]>([]);
  const curtain = useRef(false);

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    },
    [],
  );

  const go = useCallback(
    (to: string) => {
      const next = parseHash(to);
      const current = parseHash(window.location.hash);
      const samePage = next.path === current.path;

      // Same page: just move to the section (or the top).
      if (samePage && !curtain.current) {
        if (window.location.hash === `#${to}`) {
          if (next.section) document.getElementById(next.section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          window.location.hash = to;
        }
        return;
      }
      if (curtain.current) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        window.location.hash = to;
        return;
      }

      curtain.current = true;
      setTransitioning(true);
      timers.current.push(
        window.setTimeout(() => {
          window.location.hash = to;
          setRoute(next);
          timers.current.push(
            window.setTimeout(() => {
              setTransitioning(false);
              curtain.current = false;
            }, 60),
          );
        }, 320),
      );
    },
    [],
  );

  // Scroll + document metadata for the active route.
  useEffect(() => {
    const meta = PAGE_META[route.path] ?? PAGE_META['/'];
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', meta.description);

    if (route.section) {
      const id = window.setTimeout(() => {
        document.getElementById(route.section!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 140);
      return () => window.clearTimeout(id);
    }
    try {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } catch {
      window.scrollTo(0, 0);
    }
  }, [route.path, route.section]);

  const value = useMemo(() => ({ route, go, transitioning }), [route, go, transitioning]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const { go } = useRouter();
  const handle = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    go(to);
  };
  return (
    <a href={`#${to}`} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
