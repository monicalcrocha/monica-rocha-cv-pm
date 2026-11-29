import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Plus, Menu, X, ChevronDown, ChevronRight, Download, ExternalLink, PanelLeft, Grid3x3 } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { VIEWS } from '@/lib/nav';
import { CV_PDF, SALES_CV_URL } from '@/lib/config';
import { allIssues } from '@/data/issues';
import { TypeIcon, Avatar } from '@/components/ui';
import IssueModal from '@/components/IssueModal';
import CreateModal from '@/components/CreateModal';

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 px-1.5 py-1 rounded hover:bg-neutralHover">
      <span className="w-6 h-6 rounded-[5px] bg-brand text-white text-[10px] font-bold flex items-center justify-center">MR</span>
      <span className="font-semibold text-text hidden sm:inline">Mónica Rocha</span>
    </Link>
  );
}

function SearchBox() {
  const { t, tx } = useLanguage();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const box = useRef(null);
  const needle = q.trim().toLowerCase();
  const hits = needle
    ? allIssues.filter(i => `${i.key} ${tx(i.title)} ${tx(i.description)}`.toLowerCase().includes(needle)).slice(0, 7)
    : allIssues.filter(i => i.type === 'epic').slice().reverse().slice(0, 5);

  useEffect(() => {
    const onDoc = e => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const go = key => { setOpen(false); setQ(''); navigate(`${pathname}?selectedIssue=${key}`); };
  const submit = e => {
    e.preventDefault();
    if (!needle) return;
    setOpen(false);
    navigate(`/list?q=${encodeURIComponent(q.trim())}`);
    setQ('');
  };

  return (
    <div ref={box} className="relative w-full max-w-[560px]">
      <form onSubmit={submit} role="search">
        <label htmlFor="global-search" className="sr-only">{t.search}</label>
        <Search className="w-4 h-4 text-subtle absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <input id="global-search" value={q} onChange={e => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
          onKeyDown={e => e.key === 'Escape' && setOpen(false)} placeholder={t.search} autoComplete="off"
          className="w-full h-8 pl-8 pr-3 rounded border border-borderBold bg-white text-sm placeholder:text-subtle focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand" />
      </form>
      {open && (
        <div className="absolute left-0 right-0 top-10 bg-white rounded shadow-overlay py-2 z-40">
          <p className="px-3 pb-1 text-[11px] font-semibold uppercase text-subtle">{needle ? t.views.list : t.recent}</p>
          {hits.length === 0 && <p className="px-3 py-2 text-sm text-subtle">{t.noResults}</p>}
          {hits.map(i => (
            <button key={i.key} onClick={() => go(i.key)} className="w-full flex items-center gap-2 px-3 py-1.5 text-left hover:bg-neutralHover">
              <TypeIcon type={i.type} />
              <span className="text-sm text-text truncate flex-1">{tx(i.title)}</span>
              <span className="text-xs text-subtle">{i.key}</span>
            </button>
          ))}
          <p className="px-3 pt-2 mt-1 border-t border-border text-xs text-subtle">{t.searchHint}</p>
        </div>
      )}
    </div>
  );
}

const HINT_KEY = 'pm-contact-hint';

// Onboarding-style callout pointing at the Create button, shown once per session.
function ContactHint({ visible, onCta, onClose }) {
  const { t } = useLanguage();
  if (!visible) return null;
  return (
    <div role="dialog" aria-labelledby="hint-title" className="absolute right-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 top-11 w-72 z-40 rounded-lg bg-epic text-white shadow-overlay p-4">
      <span className="absolute -top-1.5 right-6 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 w-3 h-3 rotate-45 bg-epic" aria-hidden="true" />
      <p id="hint-title" className="font-semibold">{t.hintTitle}</p>
      <p className="text-sm mt-1 text-white/90 leading-snug">{t.hintText}</p>
      <div className="flex justify-end gap-2 mt-3">
        <button onClick={onClose} className="h-8 px-3 rounded text-sm font-medium hover:bg-white/15">{t.hintLater}</button>
        <button onClick={onCta} className="h-8 px-3 rounded text-sm font-medium bg-white text-epic hover:bg-white/90">{t.hintCta}</button>
      </div>
    </div>
  );
}

function LangToggle() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div role="group" aria-label={t.language} className="flex rounded border border-border overflow-hidden text-xs font-semibold">
      {['pt', 'en'].map(l => (
        <button key={l} onClick={() => setLanguage(l)} aria-pressed={language === l}
          className={`px-2 py-1 uppercase ${language === l ? 'bg-selected text-selectedText' : 'text-subtle hover:bg-neutralHover'}`}>{l}</button>
      ))}
    </div>
  );
}

function Sidebar({ onNavigate }) {
  const { t, tx } = useLanguage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(true);
  const recent = allIssues.filter(i => i.type === 'epic').slice(-3).reverse();
  const item = 'flex items-center gap-2.5 px-2 h-8 rounded text-sm';
  return (
    <nav aria-label={t.spaces} className="h-full overflow-y-auto scroll-thin px-2 py-3 text-subtle">
      <p className="px-2 mb-1 text-[11px] font-semibold uppercase">{t.recent}</p>
      {recent.map(i => (
        <Link key={i.key} to={`${pathname}?selectedIssue=${i.key}`} onClick={onNavigate} className={`${item} hover:bg-neutralHover`}>
          <TypeIcon type={i.type} /><span className="truncate text-text">{tx(i.title)}</span>
        </Link>
      ))}
      <p className="px-2 mt-4 mb-1 text-[11px] font-semibold uppercase">{t.spaces}</p>
      <button onClick={() => setOpen(o => !o)} aria-expanded={open} className={`${item} w-full hover:bg-neutralHover text-text font-medium`}>
        {open ? <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" /> : <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />}
        <span className="w-5 h-5 rounded bg-brand text-white text-[8px] font-bold flex items-center justify-center">MR</span>
        <span className="truncate">{t.projectName}</span>
      </button>
      {open && VIEWS.map(({ key, path, icon: Icon }) => (
        <NavLink key={key} to={path} end onClick={onNavigate}
          className={({ isActive }) => `${item} pl-8 ${isActive ? 'bg-selected text-selectedText font-medium' : 'hover:bg-neutralHover'}`}>
          <Icon className="w-4 h-4" aria-hidden="true" />{t.views[key]}
        </NavLink>
      ))}
      <p className="px-2 mt-4 mb-1 text-[11px] font-semibold uppercase">{t.otherSpaces}</p>
      <a href={SALES_CV_URL} target="_blank" rel="noopener noreferrer" className={`${item} hover:bg-neutralHover`}>
        <span className="w-5 h-5 rounded bg-[#A84E2A] text-white text-[8px] font-bold flex items-center justify-center">CV</span>
        <span className="truncate flex-1">{t.salesCv}</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </nav>
  );
}

export default function Layout() {
  const { t } = useLanguage();
  const [params, setParams] = useSearchParams();
  const [drawer, setDrawer] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [creating, setCreating] = useState(false);
  const [hint, setHint] = useState(false);
  const dismissHint = () => { setHint(false); try { sessionStorage.setItem(HINT_KEY, '1'); } catch { /* storage unavailable */ } };
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(HINT_KEY) === '1'; } catch { /* storage unavailable */ }
    if (seen) return;
    const id = setTimeout(() => setHint(true), 4000);
    return () => clearTimeout(id);
  }, []);
  const openCreate = () => { dismissHint(); setCreating(true); };
  const { pathname } = useLocation();
  const selected = params.get('selectedIssue');
  const closeIssue = () => { const p = new URLSearchParams(params); p.delete('selectedIssue'); setParams(p); };
  const view = VIEWS.find(v => v.path === pathname);

  useEffect(() => { setDrawer(false); }, [pathname]);
  useEffect(() => {
    const open = () => { setHint(false); setCreating(true); };
    window.addEventListener('open-create', open);
    return () => window.removeEventListener('open-create', open);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:px-3 focus:py-2 focus:bg-white focus:shadow-overlay">{t.skip}</a>
      <header className="h-14 flex-shrink-0 border-b border-border bg-white flex items-center gap-2 px-3 sticky top-0 z-30">
        <button onClick={() => setDrawer(true)} aria-label={t.menu} className="lg:hidden p-1.5 rounded hover:bg-neutralHover text-subtle"><Menu className="w-5 h-5" aria-hidden="true" /></button>
        <button onClick={() => setCollapsed(c => !c)} aria-label={t.menu} aria-expanded={!collapsed} className="hidden lg:block p-1.5 rounded hover:bg-neutralHover text-subtle"><PanelLeft className="w-4 h-4" aria-hidden="true" /></button>
        <span className="hidden sm:block p-1.5 text-subtle" aria-hidden="true"><Grid3x3 className="w-4 h-4" /></span>
        <Logo />
        <div className="flex-1 flex items-center justify-center gap-2 min-w-0 px-2">
          <SearchBox />
          <div className="relative flex-shrink-0">
            <button onClick={openCreate} className={`h-8 px-3 rounded bg-brand hover:bg-brandHover text-white text-sm font-medium inline-flex items-center gap-1 ${hint ? 'ring-2 ring-epic ring-offset-2' : ''}`}>
              <Plus className="w-4 h-4" aria-hidden="true" /><span className="hidden sm:inline">{t.create}</span><span className="sr-only sm:hidden">{t.create}</span>
            </button>
            <ContactHint visible={hint && !creating} onCta={openCreate} onClose={dismissHint} />
          </div>
        </div>
        <LangToggle />
        <Avatar size={28} className="hidden sm:block" />
      </header>

      <div className="flex flex-1 min-h-0">
        <aside className={`hidden ${collapsed ? '' : 'lg:block'} w-60 flex-shrink-0 border-r border-border bg-white sticky top-14 h-[calc(100vh-3.5rem)]`}>
          <Sidebar />
        </aside>
        {drawer && (
          <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label={t.menu}>
            <div className="absolute inset-0 bg-text/40" onClick={() => setDrawer(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-overlay flex flex-col">
              <div className="h-14 flex items-center justify-between px-3 border-b border-border">
                <Logo />
                <button onClick={() => setDrawer(false)} aria-label={t.close} className="p-1.5 rounded hover:bg-neutralHover text-subtle"><X className="w-5 h-5" aria-hidden="true" /></button>
              </div>
              <div className="flex-1 min-h-0"><Sidebar onNavigate={() => setDrawer(false)} /></div>
            </div>
          </div>
        )}

        <main id="main" className="flex-1 min-w-0">
          <div className="px-4 sm:px-8 pt-5">
            <p className="text-sm text-subtle">{t.spaces} <span aria-hidden="true">/</span> <Link to="/" className="hover:underline">{t.projectName}</Link></p>
            <div className="flex flex-wrap items-center justify-between gap-3 mt-2">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-8 h-8 rounded-md bg-brand text-white text-xs font-bold flex items-center justify-center flex-shrink-0">MR</span>
                <h1 className="text-2xl font-semibold text-text truncate">{t.projectName} <span className="text-subtle font-normal hidden md:inline">· {t.projectSub}</span></h1>
              </div>
              <a href={CV_PDF} download="Monica_Rocha_CV_PM.pdf" className="h-8 px-3 rounded bg-neutralHover hover:bg-neutralPressed text-text text-sm font-medium inline-flex items-center gap-1.5">
                <Download className="w-4 h-4" aria-hidden="true" />{t.downloadCv}
              </a>
            </div>
            <nav aria-label={t.projectName} className="mt-3 -mx-1 flex gap-1 overflow-x-auto scroll-thin border-b border-border">
              {VIEWS.map(({ key, path }) => (
                <NavLink key={key} to={path} end
                  className={({ isActive }) => `px-2 pb-2 pt-1 text-sm font-medium whitespace-nowrap border-b-2 -mb-px ${isActive ? 'border-brand text-brand' : 'border-transparent text-subtle hover:text-text hover:border-borderBold'}`}>
                  {t.views[key]}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="px-4 sm:px-8 py-6" aria-label={view ? t.views[view.key] : undefined}>
            <Outlet />
          </div>
        </main>
      </div>

      <IssueModal issueKey={selected} onClose={closeIssue} />
      <CreateModal open={creating} onClose={() => setCreating(false)} />
    </div>
  );
}
