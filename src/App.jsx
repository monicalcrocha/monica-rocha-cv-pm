import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from '@/lib/i18n';
import Layout from '@/components/Layout';
import Summary from '@/pages/Summary';
import Timeline from '@/pages/Timeline';
import Backlog from '@/pages/Backlog';
import Board from '@/pages/Board';
import List from '@/pages/List';
import Releases from '@/pages/Releases';
import Components from '@/pages/Components';
import Pages from '@/pages/Pages';
import NotFound from '@/pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Summary />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/backlog" element={<Backlog />} />
            <Route path="/board" element={<Board />} />
            <Route path="/list" element={<List />} />
            <Route path="/releases" element={<Releases />} />
            <Route path="/components" element={<Components />} />
            <Route path="/pages" element={<Pages />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
