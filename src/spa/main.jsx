import { Component, StrictMode, Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation, useNavigate, useNavigationType, useParams } from 'react-router';
import '@fontsource-variable/instrument-sans/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';
import '@fontsource-variable/fraunces/opsz.css';
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/ui.css';
import '@/styles/code.css';
import '@/styles/content.css';
import '@/styles/search.css';
import '@/styles/appearance.css';
import '@/styles/motion.css';
import '@/styles/polish.css';
import '@/styles/home.css';
import '@/styles/extras.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BookmarksSync from '@/components/layout/BookmarksSync';
import NavProgress from '@/components/layout/NavProgress';
import BackButton from '@/components/layout/BackButton';
import ScrollTop from '@/components/layout/ScrollTop';
import { ThemeSync } from '@/theme/client';
import NotFound from '@/app/not-found';
import ErrorView from '@/app/error';
import { resolve } from './resolve';

const pages = import.meta.glob('../app/**/page.jsx');
const loaders = import.meta.glob('../app/**/loading.jsx', { eager: true });
const dirOf = (file) => file.slice('../app'.length, file.lastIndexOf('/'));

// nearest loading.jsx walking up the folders, same as the old routing
function skeletonFor(dir) {
  for (let d = dir; ; d = d.slice(0, d.lastIndexOf('/'))) {
    const hit = loaders[`../app${d}/loading.jsx`];
    if (hit) return <hit.default />;
    if (!d) return null;
  }
}

// a new deploy removes old chunk files, so reload once when one is missing
// reading sessionStorage throws when the browser blocks site data, so it is never touched unguarded
const flag = {
  get: () => { try { return sessionStorage.getItem('reloaded'); } catch { return 'blocked'; } },
  set: () => { try { sessionStorage.setItem('reloaded', '1'); return true; } catch { return false; } },
  clear: () => { try { sessionStorage.removeItem('reloaded'); } catch {} },
};
const importPage = (load) => load().catch((err) => {
  if (!flag.get() && flag.set()) location.reload();
  throw err;
});

function Page({ load, skeleton }) {
  const params = useParams();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [state, setState] = useState({ key: null });
  const key = pathname;

  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const mod = await importPage(load);
        const props = { params: Promise.resolve(params), searchParams: Promise.resolve(Object.fromEntries(new URLSearchParams(search))) };
        const [meta, view] = await Promise.all([
          mod.generateMetadata ? mod.generateMetadata(props) : mod.metadata,
          (async () => resolve(await mod.default(props)))(),
        ]);
        if (!live) return;
        const t = meta?.title;
        document.title = t?.absolute || (t ? `${t} | Prepare it` : 'Prepare it: practice interview problems');
        flag.clear();
        setState({ key, view });
      } catch (err) {
        if (!live) return;
        if (err.kind === 'redirect') navigate(err.to, { replace: true });
        else if (err.kind === 'notFound') {
          document.title = 'Page not found | Prepare it';
          setState({ key, view: <NotFound /> });
        }
        else setState({ key, error: err });
      }
    })();
    return () => { live = false; };
  }, [key]);

  // a link like /contact#email: the target only exists once the page has rendered
  useEffect(() => {
    if (state.key === key && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [state]);

  if (state.key !== key) return skeleton;
  if (state.error) return <ErrorView error={state.error} reset={() => location.reload()} />;
  return <Suspense fallback={skeleton}>{state.view}</Suspense>;
}

class Boundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  render() { return this.state.error ? <ErrorView error={this.state.error} reset={() => location.reload()} /> : this.props.children; }
}

function App() {
  const { pathname, state } = useLocation();
  const type = useNavigationType();
  const [footer, setFooter] = useState(null);
  useEffect(() => { resolve(<Footer />).then(setFooter).catch(() => {}); }, []);
  useEffect(() => { if (type !== 'POP' && state?.scroll !== false) window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <NavProgress />
      <ThemeSync />
      <BookmarksSync />
      <Header />
      <main id="main">
        <BackButton />
        <Boundary key={pathname}>
          <Routes>
            {Object.entries(pages).map(([file, load]) => {
              const dir = dirOf(file);
              const path = dir.replace(/\[(\w+)\]/g, ':$1') || '/';
              return <Route key={path} path={path} element={<Page key={path} load={load} skeleton={skeletonFor(dir)} />} />;
            })}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Boundary>
      </main>
      {footer}
      <ScrollTop />
    </>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>);
