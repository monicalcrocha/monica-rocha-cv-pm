import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { X, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useModal } from '@/lib/useModal';
import { findIssue, epics } from '@/data/issues';
import { recommendations } from '@/data/recommendations';
import { TypeIcon, Lozenge, Avatar, Label, IssueLink } from '@/components/ui';

const fmt = (ym, language, yearOnly) => {
  if (!ym) return null;
  const [y, m] = ym.split('-').map(Number);
  if (yearOnly) return String(y);
  const names = language === 'pt'
    ? ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${names[m - 1]} ${y}`;
};

function Field({ label, children }) {
  return (
    <div className="grid grid-cols-[110px_1fr] gap-3 py-2 text-sm">
      <dt className="text-subtle font-medium">{label}</dt>
      <dd className="text-text min-w-0">{children}</dd>
    </div>
  );
}

function Progress({ items }) {
  const n = items.length || 1;
  const pct = s => (items.filter(i => i.status === s).length / n) * 100;
  return (
    <div className="flex h-1.5 rounded-full overflow-hidden bg-todoBg" aria-hidden="true">
      <span className="bg-[#22A06B]" style={{ width: `${pct('done')}%` }} />
      <span className="bg-[#1D7AFC]" style={{ width: `${pct('inprogress')}%` }} />
    </div>
  );
}

function Activity({ issue, epic }) {
  const { t, tx, language } = useLanguage();
  const [tab, setTab] = useState('comments');
  const recs = (issue.type === 'epic' ? issue.recommendations : null) || [];
  const letters = recommendations[language];
  const history = [];
  const y = epic?.yearOnly;
  if (epic) {
    history.push({ date: fmt(epic.start, language, y), text: t.created });
    history.push({ date: fmt(epic.start, language, y), text: t.changedStatus, from: 'todo', to: 'inprogress' });
    if (epic.status === 'done') history.push({ date: fmt(epic.end, language, y), text: t.changedStatus, from: 'inprogress', to: 'done' });
  }
  return (
    <section className="mt-8">
      <h3 className="text-base font-semibold mb-2">{t.activityTitle}</h3>
      <div role="tablist" className="flex gap-1 mb-4">
        {['comments', 'history'].map(k => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`px-2.5 py-1 rounded text-sm font-medium ${tab === k ? 'bg-selected text-selectedText' : 'text-subtle hover:bg-neutralHover'}`}>{t[k]}</button>
        ))}
      </div>
      {tab === 'comments' && (
        recs.length === 0 ? <p className="text-sm text-subtle">{t.noComments}</p> : (
          <ul className="space-y-5">
            {recs.map(idx => {
              const r = letters[idx];
              const first = r.text.split('\n').filter(Boolean).slice(0, 2).join(' ');
              return (
                <li key={idx} className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-epicSoft text-epic text-xs font-semibold flex items-center justify-center flex-shrink-0">
                    {r.name.split(' ').map(p => p[0]).slice(0, 2).join('')}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm"><span className="font-semibold">{r.name}</span> <span className="text-subtle">· {r.role}, {r.company}</span></p>
                    <p className="text-sm text-text mt-1 leading-relaxed">{first.length > 320 ? first.slice(0, 320) + '…' : first}</p>
                    <Link to={`/pages?letter=${idx}`} className="text-sm text-brand hover:underline mt-1 inline-block">{t.readPage}</Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )
      )}
      {tab === 'history' && history.length === 0 && <p className="text-sm text-subtle">—</p>}
      {tab === 'history' && (
        <ul className="space-y-3">
          {history.map((h, i) => (
            <li key={i} className="flex items-start gap-3 text-sm">
              <Avatar size={28} />
              <div>
                <p><span className="font-semibold">Mónica Rocha</span> {h.text} <span className="text-subtle">· {h.date}</span></p>
                {h.from && <p className="mt-1 flex items-center gap-2"><Lozenge status={h.from} /><ChevronRight className="w-3.5 h-3.5 text-subtle" aria-hidden="true" /><Lozenge status={h.to} /></p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function IssueModal({ issueKey, onClose }) {
  const { t, tx, language } = useLanguage();
  const { pathname } = useLocation();
  const issue = issueKey ? findIssue(issueKey) : null;
  const ref = useModal(!!issueKey, onClose);
  if (!issueKey) return null;
  const epic = issue && (issue.type === 'epic' ? issue : epics.find(e => e.key === issue.parent));
  const desc = issue ? tx(issue.description) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-0 sm:p-6 bg-text/50 overflow-y-auto" onClick={onClose}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="issue-title"
        className="bg-white sm:rounded-lg shadow-overlay w-full max-w-5xl min-h-screen sm:min-h-0 sm:my-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between gap-2 px-5 sm:px-6 h-14 border-b border-border">
          {issue ? (
            <nav aria-label="breadcrumb" className="flex items-center gap-1.5 text-sm text-subtle min-w-0">
              {issue.parent && (<>
                <TypeIcon type="epic" />
                <Link to={`${pathname}?selectedIssue=${issue.parent}`} className="hover:underline truncate max-w-[180px]">{issue.parent}</Link>
                <span aria-hidden="true">/</span>
              </>)}
              <TypeIcon type={issue.type} />
              <span className="text-text">{issue.key}</span>
            </nav>
          ) : <span />}
          <button onClick={onClose} aria-label={t.close} className="p-1.5 rounded hover:bg-neutralHover text-subtle"><X className="w-5 h-5" aria-hidden="true" /></button>
        </div>

        {!issue ? <p className="p-6 text-sm text-subtle">{t.issueNotFound}</p> : (
          <div className="grid grid-cols-1 md:grid-cols-[1fr_320px]">
            <div className="p-5 sm:p-6 min-w-0">
              <h2 id="issue-title" className="text-2xl font-semibold text-text leading-tight">{tx(issue.title)}</h2>
              {issue.type === 'epic' && <p className="text-sm text-subtle mt-1">{tx(issue.org)}</p>}

              <h3 className="text-base font-semibold mt-6 mb-2">{t.description}</h3>
              <div className="text-sm text-text leading-relaxed space-y-2">
                {(Array.isArray(desc) ? desc : [desc]).map((p, i) => <p key={i}>{p}</p>)}
              </div>
              {issue.note && <p className="text-xs text-subtle italic mt-2">{tx(issue.note)}</p>}
              {issue.cta && (
                <button onClick={() => { onClose(); window.dispatchEvent(new Event('open-create')); }}
                  className="mt-4 h-8 px-3 rounded bg-brand hover:bg-brandHover text-white text-sm font-medium">{t.bookCta}</button>
              )}

              {issue.type === 'epic' && issue.children?.length > 0 && (
                <section className="mt-8">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-semibold">{t.childItems}</h3>
                    <span className="text-xs text-subtle">{t.done(issue.children.filter(c => c.status === 'done').length, issue.children.length)}</span>
                  </div>
                  <Progress items={issue.children} />
                  <ul className="mt-3 border border-border rounded divide-y divide-border">
                    {issue.children.map(c => (
                      <li key={c.key}>
                        <IssueLink issueKey={c.key} className="flex items-center gap-2 px-3 py-2 hover:bg-neutral">
                          <TypeIcon type={c.type} />
                          <span className="text-xs text-subtle w-12 flex-shrink-0">{c.key}</span>
                          <span className="text-sm text-text flex-1 min-w-0 truncate">{tx(c.title)}</span>
                          <Lozenge status={c.status} />
                        </IssueLink>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {issue.type === 'epic' && <Activity issue={issue} epic={issue} />}
            </div>

            <aside className="p-5 sm:p-6 md:border-l border-t md:border-t-0 border-border bg-white">
              <div className="mb-4"><span className="inline-flex items-center gap-2 h-8 px-3 rounded bg-neutralHover text-sm font-medium"><Lozenge status={issue.status} /></span></div>
              <div className="border border-border rounded">
                <h3 className="px-4 py-2.5 border-b border-border text-sm font-semibold">{t.details}</h3>
                <dl className="px-4 py-1">
                  <Field label={t.assignee}><span className="inline-flex items-center gap-2"><Avatar size={24} />Mónica Rocha</span></Field>
                  {epic && <Field label={t.organisation}>{tx(epic.org)}</Field>}
                  {issue.parent && <Field label={t.parent}><IssueLink issueKey={issue.parent} className="text-brand hover:underline">{tx(epic.title)}</IssueLink></Field>}
                  {issue.streams && <Field label={t.streams}><span className="flex flex-wrap gap-1">{tx(issue.streams).map(s => <Label key={s}>{s}</Label>)}</span></Field>}
                  {epic?.team && <Field label={t.team}><span className="flex flex-wrap gap-1">{epic.team.map(s => <Label key={s}>{s}</Label>)}</span></Field>}
                  <Field label={t.labels}>
                    {issue.labels?.length ? <span className="flex flex-wrap gap-1">{issue.labels.map(l => <Label key={l}>{l}</Label>)}</span> : <span className="text-subtle">{t.none}</span>}
                  </Field>
                  {issue.type === 'epic' && <Field label={t.startDate}>{fmt(issue.start, language, issue.yearOnly)}</Field>}
                  {issue.type === 'epic' && <Field label={t.dueDate}>{issue.end ? fmt(issue.end, language, issue.yearOnly) : t.present}</Field>}
                </dl>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
