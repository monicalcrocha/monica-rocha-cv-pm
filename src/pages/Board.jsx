import { useState } from 'react';
import { useLanguage } from '@/lib/i18n';
import { epics } from '@/data/issues';
import { TypeIcon, Avatar, IssueLink, Label } from '@/components/ui';

const COLS = ['todo', 'inprogress', 'done'];

export default function Board() {
  const { t, tx } = useLanguage();
  const [epicKey, setEpicKey] = useState('MR-6');
  const items = epics.filter(e => epicKey === 'all' || e.key === epicKey).flatMap(e => e.children.map(c => ({ ...c, parent: e.key })));
  const chips = [{ key: 'all', label: t.allEpics }, ...epics.slice().reverse().map(e => ({ key: e.key, label: tx(e.title) }))];

  return (
    <div>
      <div className="flex items-center gap-2 mb-5 overflow-x-auto scroll-thin pb-1">
        <span className="text-sm font-medium text-subtle flex-shrink-0">{t.epicFilter}:</span>
        {chips.map(c => (
          <button key={c.key} onClick={() => setEpicKey(c.key)} aria-pressed={epicKey === c.key}
            className={`h-8 px-3 rounded text-sm whitespace-nowrap border ${epicKey === c.key ? 'bg-selected border-brand text-selectedText font-medium' : 'border-border text-subtle hover:bg-neutralHover'}`}>
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
        {COLS.map(col => {
          const list = items.filter(i => i.status === col);
          return (
            <section key={col} aria-label={t.status[col]} className="bg-neutralHover rounded-lg p-2 min-h-[120px]">
              <h2 className="px-2 py-2 text-xs font-semibold uppercase text-subtle">{t.status[col]} <span className="ml-1 font-normal">{list.length}</span></h2>
              <ul className="space-y-2">
                {list.map(i => (
                  <li key={i.key}>
                    <IssueLink issueKey={i.key} className={`block bg-white rounded shadow-raised p-3 hover:bg-neutral ${i.cta ? 'ring-2 ring-brand ring-offset-0' : ''}`}>
                      <p className="text-sm text-text leading-snug">{tx(i.title)}</p>
                      {(i.streams || i.labels?.length > 0) && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {(i.streams ? tx(i.streams) : i.labels).map(l => <Label key={l}>{l}</Label>)}
                        </div>
                      )}
                      <div className="flex items-center gap-2 mt-3">
                        <TypeIcon type={i.type} />
                        <span className="text-xs text-subtle font-medium">{i.key}</span>
                        <span className="ml-auto"><Avatar size={20} /></span>
                      </div>
                    </IssueLink>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
