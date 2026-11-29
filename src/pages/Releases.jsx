import { useState } from 'react';
import { ChevronRight, ChevronDown, Award } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { releases } from '@/data/issues';
import { Lozenge, ViewHeader, IssueLink } from '@/components/ui';
import DocModal from '@/components/DocModal';

export default function Releases() {
  const { t, tx } = useLanguage();
  const [open, setOpen] = useState({ 0: true });
  const [doc, setDoc] = useState(null);
  return (
    <div>
      <ViewHeader intro={t.releasesIntro} />
      <div className="border border-border rounded-lg overflow-hidden">
        <div className="hidden sm:grid grid-cols-[1fr_120px_140px_100px] gap-3 px-4 py-2 bg-neutral text-xs font-semibold text-subtle">
          <span>{t.colVersion}</span><span>{t.colStatus}</span><span>{t.colReleaseDate}</span><span className="text-right">{t.colDescription}</span>
        </div>
        <ul className="divide-y divide-border">
          {releases.map((r, i) => (
            <li key={i}>
              <button onClick={() => setOpen(o => ({ ...o, [i]: !o[i] }))} aria-expanded={!!open[i]}
                className="w-full grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_120px_140px_100px] gap-3 px-4 py-3 text-left hover:bg-neutral items-center">
                <span className="flex items-center gap-2 text-sm font-medium text-text">
                  {open[i] ? <ChevronDown className="w-4 h-4 text-subtle" aria-hidden="true" /> : <ChevronRight className="w-4 h-4 text-subtle" aria-hidden="true" />}
                  {tx(r.name)}
                </span>
                <span><Lozenge status={r.status} /></span>
                <span className="hidden sm:block text-sm text-subtle">{r.date ? tx(r.date) : '—'}</span>
                <span className="hidden sm:block text-sm text-subtle text-right">{r.items.length}</span>
              </button>
              {open[i] && (
                <ul className="pb-3 px-4 sm:pl-10 space-y-1.5">
                  {r.items.map((it, j) => (
                    <li key={j} className="flex items-center justify-between gap-3 text-sm">
                      <span className="text-text">{tx(it.title)}</span>
                      {it.url && (
                        <button onClick={() => setDoc({ url: it.url, title: `${t.certificate}: ${tx(it.title)}` })}
                          className="inline-flex items-center gap-1 text-xs text-brand hover:underline flex-shrink-0">
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />{t.viewCert}
                        </button>
                      )}
                    </li>
                  ))}
                  {r.issue && <li><IssueLink issueKey={r.issue} className="text-xs text-brand hover:underline">{r.issue}</IssueLink></li>}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
      <DocModal doc={doc} onClose={() => setDoc(null)} />
    </div>
  );
}
