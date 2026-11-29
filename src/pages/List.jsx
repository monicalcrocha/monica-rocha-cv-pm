import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { allIssues, findIssue } from '@/data/issues';
import { TypeIcon, Lozenge, IssueLink, ViewHeader } from '@/components/ui';

// Tiny JQL: "field = value" clauses joined by AND; anything else is free text.
function parse(q) {
  const clauses = [], words = [];
  q.split(/\s+AND\s+/i).forEach(part => {
    const m = part.trim().match(/^(status|type|label|labels)\s*=\s*"?([^"]+?)"?$/i);
    if (m) clauses.push([m[1].toLowerCase().replace('labels', 'label'), m[2].toLowerCase().replace(/\s+/g, '')]);
    else if (part.trim()) words.push(part.trim().toLowerCase());
  });
  return { clauses, words };
}

const STATUS_ALIASES = { 'todo': 'todo', 'porfazer': 'todo', 'inprogress': 'inprogress', 'emcurso': 'inprogress', 'done': 'done', 'concluído': 'done', 'concluido': 'done' };

export default function List() {
  const { t, tx } = useLanguage();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const results = useMemo(() => {
    const { clauses, words } = parse(q);
    return allIssues.filter(i => {
      for (const [f, v] of clauses) {
        if (f === 'status' && i.status !== (STATUS_ALIASES[v] || v)) return false;
        if (f === 'type' && i.type !== v) return false;
        if (f === 'label' && !(i.labels || []).some(l => l.toLowerCase() === v)) return false;
      }
      const hay = `${i.key} ${tx(i.title)} ${[].concat(tx(i.description)).join(' ')} ${(i.labels || []).join(' ')}`.toLowerCase();
      return words.every(w => hay.includes(w));
    });
  }, [q, tx]);

  const update = v => {
    setQ(v);
    const p = new URLSearchParams(params);
    if (v) p.set('q', v); else p.delete('q');
    setParams(p, { replace: true });
  };

  return (
    <div>
      <ViewHeader intro={t.listIntro} />
      <div className="relative max-w-2xl">
        <Search className="w-4 h-4 text-subtle absolute left-2.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <label htmlFor="jql" className="sr-only">JQL</label>
        <input id="jql" value={q} onChange={e => update(e.target.value)} placeholder={t.jqlPlaceholder} spellCheck={false}
          className="w-full h-9 pl-8 pr-20 rounded border-2 border-border bg-neutral font-mono text-[13px] focus:outline-none focus:bg-white focus:border-brand" />
        {q && <button onClick={() => update('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-subtle hover:text-text px-2 py-1">{t.clear}</button>}
      </div>
      <p className="text-xs text-subtle mt-2">{t.jqlHelp}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {['status = done', 'status = inprogress', 'type = epic', 'label = Sales', 'label = Product', 'label = Requirements'].map(ex => (
          <button key={ex} onClick={() => update(ex)} className="font-mono text-xs px-2 py-1 rounded border border-border text-subtle hover:bg-neutralHover">{ex}</button>
        ))}
      </div>
      <p className="text-sm text-subtle mt-5 mb-2" aria-live="polite">{t.results(results.length)}</p>
      <div className="border border-border rounded-lg overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="bg-neutral text-left text-xs text-subtle">
            <tr>
              <th className="px-3 py-2 font-semibold w-12">{t.colType}</th>
              <th className="px-3 py-2 font-semibold w-20">{t.colKey}</th>
              <th className="px-3 py-2 font-semibold">{t.colSummary}</th>
              <th className="px-3 py-2 font-semibold w-32">{t.colStatus}</th>
              <th className="px-3 py-2 font-semibold w-64">{t.colParent}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {results.map(i => (
              <tr key={i.key} className="hover:bg-neutral">
                <td className="px-3 py-2"><TypeIcon type={i.type} /></td>
                <td className="px-3 py-2"><IssueLink issueKey={i.key} className="text-brand hover:underline">{i.key}</IssueLink></td>
                <td className="px-3 py-2"><IssueLink issueKey={i.key} className="text-text hover:underline">{tx(i.title)}</IssueLink></td>
                <td className="px-3 py-2"><Lozenge status={i.status} /></td>
                <td className="px-3 py-2 text-subtle truncate max-w-[16rem]">{i.parent ? tx(findIssue(i.parent).title) : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
