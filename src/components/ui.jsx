import { Link, useLocation } from 'react-router-dom';
import { Zap, Bookmark, SquareCheck, Diamond } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';

const TYPE = {
  epic: { Icon: Zap, bg: 'bg-epic' },
  story: { Icon: Bookmark, bg: 'bg-story' },
  task: { Icon: SquareCheck, bg: 'bg-task' },
  milestone: { Icon: Diamond, bg: 'bg-milestone' },
};

export function TypeIcon({ type, className = '' }) {
  const { t } = useLanguage();
  const { Icon, bg } = TYPE[type] || TYPE.task;
  return (
    <span title={t.types[type]} className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] ${bg} flex-shrink-0 ${className}`}>
      <Icon className="w-2.5 h-2.5 text-white" strokeWidth={2.75} aria-hidden="true" />
      <span className="sr-only">{t.types[type]}</span>
    </span>
  );
}

const LOZ = {
  todo: 'bg-todoBg text-todoText',
  inprogress: 'bg-progBg text-progText',
  done: 'bg-doneBg text-doneText',
  released: 'bg-doneBg text-doneText',
};

export function Lozenge({ status, className = '' }) {
  const { t } = useLanguage();
  return (
    <span className={`inline-block px-1 rounded-[3px] text-[11px] font-bold uppercase leading-4 whitespace-nowrap ${LOZ[status]} ${className}`}>
      {t.status[status]}
    </span>
  );
}

export function Avatar({ size = 24, className = '' }) {
  return (
    <img src="/files/avatar.jpg" alt="Mónica Rocha" width={size} height={size}
      className={`rounded-full object-cover flex-shrink-0 ${className}`} style={{ width: size, height: size }} />
  );
}

export function VisitorAvatar({ size = 24, label }) {
  return (
    <span title={label} className="rounded-full bg-[#FFE2BD] text-[#A54800] font-semibold flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.42 }}>?</span>
  );
}

// Link that opens a work item in the modal, keeping the current view behind it.
export function IssueLink({ issueKey, className = '', children, ...rest }) {
  const { pathname } = useLocation();
  return <Link to={`${pathname}?selectedIssue=${issueKey}`} className={className} {...rest}>{children ?? issueKey}</Link>;
}

export function Card({ title, sub, action, className = '', id, children }) {
  return (
    <section id={id} className={`bg-white border border-border rounded-lg p-5 ${className}`}>
      {(title || action) && (
        <header className="flex items-start justify-between gap-3 mb-4">
          <div className="min-w-0">
            {title && <h2 className="text-base font-semibold text-text">{title}</h2>}
            {sub && <p className="text-[13px] text-subtle mt-0.5">{sub}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export function ViewHeader({ intro, children }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
      {intro && <p className="text-sm text-subtle">{intro}</p>}
      {children}
    </div>
  );
}

export function Label({ children }) {
  return <span className="inline-block px-1.5 py-px rounded-[3px] bg-neutralHover border border-border text-xs text-subtle">{children}</span>;
}
