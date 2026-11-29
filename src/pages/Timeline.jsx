import { useEffect, useRef, useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { epics, TODAY } from '@/data/issues';
import { TypeIcon, Lozenge, IssueLink, ViewHeader } from '@/components/ui';

const START_YEAR = 2013, END_YEAR = 2027;
const SCALES = { years: 7, quarters: 16, months: 40 };
const MILESTONES = { 'MR-18': '2025-06' };
const idx = ym => { const [y, m] = ym.split('-').map(Number); return (y - START_YEAR) * 12 + (m - 1); };
const MONTHS = (END_YEAR - START_YEAR + 1) * 12;
const ROW = 40;

export default function Timeline() {
  const { t, tx, language } = useLanguage();
  const [scale, setScale] = useState('quarters');
  const [open, setOpen] = useState({ 'MR-6': true });
  const scroller = useRef(null);
  const px = SCALES[scale];
  const width = MONTHS * px;
  const todayX = (idx(TODAY) + 0.5) * px;

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = Math.max(0, todayX - el.clientWidth * 0.75);
  }, [todayX]);

  const rows = epics.slice().reverse().flatMap(e => [{ issue: e, depth: 0 }, ...(open[e.key] ? e.children.map(c => ({ issue: c, depth: 1, epic: e })) : [])]);
  const monthName = m => (language === 'pt' ? 'jan fev mar abr mai jun jul ago set out nov dez' : 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ')[m];
  const years = Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, i) => START_YEAR + i);
  const ticks = scale === 'years' ? [] : Array.from({ length: MONTHS / (scale === 'quarters' ? 3 : 1) }, (_, i) => i * (scale === 'quarters' ? 3 : 1));

  return (
    <div>
      <ViewHeader intro={t.timelineIntro}>
        <div role="group" aria-label="Scale" className="flex rounded border border-border overflow-hidden text-sm">
          {Object.keys(SCALES).map(s => (
            <button key={s} onClick={() => setScale(s)} aria-pressed={scale === s}
              className={`px-3 h-8 ${scale === s ? 'bg-selected text-selectedText font-medium' : 'text-subtle hover:bg-neutralHover'}`}>{t.scale[s]}</button>
          ))}
        </div>
      </ViewHeader>

      <div className="border border-border rounded-lg overflow-hidden flex bg-white">
        {/* Left: work items */}
        <div className="w-[200px] sm:w-[340px] flex-shrink-0 border-r border-border">
          <div className="h-14 border-b border-border px-3 flex items-end pb-2 text-xs font-semibold text-subtle">{t.workItem}</div>
          {rows.map(({ issue, depth }) => (
            <div key={issue.key} className="flex items-center gap-1.5 border-b border-border last:border-0 px-2 hover:bg-neutral" style={{ height: ROW, paddingLeft: depth ? 34 : 8 }}>
              {depth === 0 ? (
                <button onClick={() => setOpen(o => ({ ...o, [issue.key]: !o[issue.key] }))} aria-expanded={!!open[issue.key]}
                  aria-label={`${open[issue.key] ? t.collapse : t.expand} ${issue.key}`} className="p-0.5 rounded hover:bg-neutralPressed text-subtle">
                  {open[issue.key] ? <ChevronDown className="w-4 h-4" aria-hidden="true" /> : <ChevronRight className="w-4 h-4" aria-hidden="true" />}
                </button>
              ) : null}
              <TypeIcon type={issue.type} />
              <IssueLink issueKey={issue.key} className="text-xs text-subtle hover:underline flex-shrink-0 hidden sm:inline">{issue.key}</IssueLink>
              <IssueLink issueKey={issue.key} className={`text-sm truncate hover:underline ${depth ? 'text-text' : 'text-text font-medium'}`}>{tx(issue.title)}</IssueLink>
              <span className="ml-auto hidden sm:block flex-shrink-0"><Lozenge status={issue.status} /></span>
            </div>
          ))}
        </div>

        {/* Right: chart */}
        <div ref={scroller} className="flex-1 overflow-x-auto scroll-thin">
          <div className="relative" style={{ width }}>
            <div className="h-14 border-b border-border relative">
              {years.map(y => (
                <div key={y} className="absolute top-0 h-full border-l border-border text-xs font-semibold text-subtle pl-1.5 pt-2" style={{ left: (y - START_YEAR) * 12 * px, width: 12 * px }}>{y}</div>
              ))}
              {ticks.map(m => (
                <div key={m} className="absolute bottom-1 text-[10px] text-subtlest pl-1" style={{ left: m * px }}>
                  {scale === 'quarters' ? `Q${(m % 12) / 3 + 1}` : monthName(m % 12)}
                </div>
              ))}
            </div>
            <div className="relative">
              {years.map(y => <div key={y} className="absolute top-0 bottom-0 border-l border-border" style={{ left: (y - START_YEAR) * 12 * px }} aria-hidden="true" />)}
              <div className="absolute top-0 bottom-0 w-0.5 bg-[#E56910] z-10" style={{ left: todayX }} aria-hidden="true">
                <span className="absolute -top-0 left-1 text-[10px] font-semibold text-[#E56910] whitespace-nowrap">{t.today}</span>
              </div>
              {rows.map(({ issue, depth }) => {
                const isEpic = depth === 0;
                const s = isEpic ? idx(issue.start) : null;
                const e = isEpic ? (issue.end ? idx(issue.end) + 1 : idx(TODAY) + 1) : null;
                const ms = MILESTONES[issue.key];
                return (
                  <div key={issue.key} className="relative border-b border-border last:border-0" style={{ height: ROW }}>
                    {isEpic && (
                      <IssueLink issueKey={issue.key}
                        className="absolute top-2 bottom-2 rounded border-2 bg-epicSoft border-epic hover:brightness-95 overflow-hidden"
                        style={{ left: s * px, width: Math.max((e - s) * px, 6) }}>
                        <span className="block px-1.5 text-[11px] leading-5 font-medium text-epic truncate">{tx(issue.title)}</span>
                        {!issue.end && <span className="absolute right-0 top-0 bottom-0 w-3 bg-gradient-to-r from-epicSoft to-white" aria-hidden="true" />}
                      </IssueLink>
                    )}
                    {ms && (
                      <IssueLink issueKey={issue.key} className="absolute top-1/2 w-3.5 h-3.5 -translate-y-1/2 -translate-x-1/2 rotate-45 bg-milestone border-2 border-white shadow-raised"
                        style={{ left: idx(ms) * px }}>
                        <span className="sr-only">{tx(issue.title)}</span>
                      </IssueLink>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
