import { ChevronDown } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { sprint } from '@/data/issues';
import { TypeIcon, Lozenge, Avatar, VisitorAvatar } from '@/components/ui';

export default function Backlog() {
  const { t, tx } = useLanguage();
  const create = () => window.dispatchEvent(new Event('open-create'));
  return (
    <section className="bg-neutral rounded-lg p-3">
      <header className="flex flex-wrap items-center gap-2 px-2 py-1">
        <ChevronDown className="w-4 h-4 text-subtle" aria-hidden="true" />
        <h2 className="text-sm font-semibold text-text">{t.sprintName}</h2>
        <span className="text-xs text-subtle">{t.issuesCount(sprint.length)}</span>
        <button onClick={create} className="ml-auto h-8 px-3 rounded bg-brand hover:bg-brandHover text-white text-sm font-medium">{t.bookCta}</button>
      </header>
      <p className="text-xs text-subtle px-8 pb-3">{t.sprintGoal}</p>
      <ul className="bg-white border border-border rounded divide-y divide-border">
        {sprint.map(s => {
          const row = (
            <>
              <TypeIcon type="task" />
              <span className="text-xs text-subtle w-14 flex-shrink-0">{s.key}</span>
              <span className="text-sm text-text flex-1 min-w-0">{tx(s.title)}</span>
              <Lozenge status={s.status} />
              <span className="flex -space-x-1.5 flex-shrink-0" title={s.who === 'both' ? t.both : t.you}>
                {s.who === 'both' && <Avatar size={24} className="ring-2 ring-white" />}
                <VisitorAvatar size={24} label={t.you} />
              </span>
            </>
          );
          return (
            <li key={s.key}>
              {s.cta
                ? <button onClick={create} className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-neutral">{row}</button>
                : <div className="flex items-center gap-3 px-3 py-2.5">{row}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
