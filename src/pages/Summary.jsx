import { Link } from 'react-router-dom';
import { CircleCheck, Users, Layers, TrendingUp, Mail, Linkedin, Github, MapPin, Bot, Workflow, LayoutDashboard, CalendarRange, Contact, FileUser, Wallet, Globe } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { allIssues, epics, stats, commercial, built, activity, skills, languages, findIssue } from '@/data/issues';
import { Card, Avatar, TypeIcon, Lozenge, IssueLink, Label } from '@/components/ui';

const ICONS = { check: CircleCheck, users: Users, layers: Layers, trend: TrendingUp };
const BUILT_ICONS = { bot: Bot, workflow: Workflow, dashboard: LayoutDashboard, calendar: CalendarRange, crm: Contact, cv: FileUser, wallet: Wallet, globe: Globe };
const STATUS_COLORS = { done: '#22A06B', inprogress: '#1D7AFC', todo: '#8590A2' };

function Donut() {
  const { t } = useLanguage();
  const counts = ['done', 'inprogress', 'todo'].map(s => [s, allIssues.filter(i => i.status === s).length]);
  const total = allIssues.length;
  const r = 52, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <svg viewBox="0 0 140 140" className="w-36 h-36 flex-shrink-0" role="img" aria-label={counts.map(([s, n]) => `${t.status[s]}: ${n}`).join(', ')}>
        <circle cx="70" cy="70" r={r} fill="none" stroke="#F1F2F4" strokeWidth="16" />
        {counts.map(([s, n]) => {
          const len = (n / total) * c;
          const el = <circle key={s} cx="70" cy="70" r={r} fill="none" stroke={STATUS_COLORS[s]} strokeWidth="16"
            strokeDasharray={`${Math.max(len - 2, 0)} ${c}`} strokeDashoffset={-offset} transform="rotate(-90 70 70)" />;
          offset += len;
          return el;
        })}
        <text x="70" y="68" textAnchor="middle" className="fill-text" style={{ fontSize: 26, fontWeight: 600 }}>{total}</text>
        <text x="70" y="88" textAnchor="middle" className="fill-subtle" style={{ fontSize: 11 }}>{t.total}</text>
      </svg>
      <ul className="space-y-2 text-sm w-full">
        {counts.map(([s, n]) => (
          <li key={s} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm" style={{ background: STATUS_COLORS[s] }} aria-hidden="true" />
            <span className="flex-1 text-text">{t.status[s]}</span>
            <span className="font-semibold">{n}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Summary() {
  const { t, tx, language } = useLanguage();
  return (
    <div className="space-y-5">
      <p className="text-sm text-subtle -mt-1">{t.summaryIntro}</p>

      <section aria-label="KPIs" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <div key={i} className="bg-white border border-border rounded-lg p-4 flex gap-3">
              <span className="w-9 h-9 rounded-full bg-neutralHover flex items-center justify-center flex-shrink-0"><Icon className="w-4 h-4 text-subtle" aria-hidden="true" /></span>
              <div className="min-w-0">
                <p className="text-base font-semibold text-text">{s.value} <span className="font-normal">{tx(s.label)}</span></p>
                <p className="text-xs text-subtle mt-0.5">
                  {s.anchor
                    ? <a href={`#${s.anchor}`} className="hover:underline">{t.built} ↓</a>
                    : s.source.split(' · ').map((k, j) => <span key={k}>{j > 0 && ' · '}<IssueLink issueKey={k} className="hover:underline">{k}</IssueLink></span>)}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card title={t.about}>
          <div className="flex items-start gap-4">
            <Avatar size={72} />
            <div className="min-w-0">
              <p className="font-semibold text-text">Mónica Rocha</p>
              <p className="text-sm text-subtle">{t.projectSub}</p>
              <p className="text-xs text-subtle mt-1 inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" aria-hidden="true" />{t.location}</p>
            </div>
          </div>
          <p className="text-sm text-text leading-relaxed mt-4">{t.aboutText}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 text-sm">
            <a href="mailto:monica.lc.rocha@gmail.com" className="inline-flex items-center gap-1.5 text-brand hover:underline"><Mail className="w-4 h-4" aria-hidden="true" />Email</a>
            <a href="https://www.linkedin.com/in/m%C3%B3nica-rocha-baa19780/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline"><Linkedin className="w-4 h-4" aria-hidden="true" />LinkedIn</a>
            <a href="https://github.com/monicalcrocha" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-brand hover:underline"><Github className="w-4 h-4" aria-hidden="true" />GitHub</a>
          </div>
          <div className="mt-5 pt-4 border-t border-border">
            <p className="text-xs font-semibold uppercase text-subtle mb-2">{t.commercial}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {commercial.map((c, i) => (
                <div key={i}>
                  <p className="text-lg font-semibold text-text">{c.value}</p>
                  <p className="text-xs text-subtle">{tx(c.label)}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card title={t.statusOverview} sub={t.statusOverviewSub} action={<Link to="/list" className="text-sm text-brand hover:underline whitespace-nowrap">{t.viewAll}</Link>}>
          <Donut />
        </Card>

        <Card title={t.recentActivity} sub={t.recentActivitySub}>
          <ul className="space-y-3">
            {activity.map((a, i) => {
              const issue = a.key && findIssue(a.key);
              return (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <Avatar size={28} />
                  <div className="min-w-0">
                    <p className="text-text">
                      <span className="font-semibold">Mónica Rocha</span> {tx(a.text)}{' '}
                      {issue ? (
                        <IssueLink issueKey={issue.key} className="inline-flex items-center gap-1 align-middle hover:underline">
                          <TypeIcon type={issue.type} /><span className="text-brand">{issue.key}: {tx(issue.title)}</span>
                        </IssueLink>
                      ) : a.link && <Link to={a.link} className="text-brand hover:underline">→</Link>}
                    </p>
                    <p className="text-xs text-subtle mt-0.5">{tx(a.date)}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card title={t.built} sub={t.builtSub} className="scroll-mt-20" id="built">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {built.map((b, i) => {
              const Icon = BUILT_ICONS[b.icon];
              return (
                <li key={i} className="flex items-start gap-2.5 rounded border border-border p-2.5">
                  <span className="w-7 h-7 rounded bg-selected flex items-center justify-center flex-shrink-0"><Icon className="w-4 h-4 text-brand" aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-text leading-snug">{tx(b.label)}</p>
                    <p className="text-xs text-subtle mt-0.5">
                      {b.personal ? t.personal : b.where}
                      {b.issue && <> · <IssueLink issueKey={b.issue} className="hover:underline">{b.issue}</IssueLink></>}
                      {b.code && <> · <a href={b.code} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">{t.seeCode}</a></>}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card title={t.epicProgress} sub={t.epicProgressSub} action={<Link to="/timeline" className="text-sm text-brand hover:underline whitespace-nowrap">{t.viewTimeline}</Link>}>
          <ul className="space-y-3">
            {epics.slice().reverse().map(e => {
              const n = e.children.length, d = e.children.filter(c => c.status === 'done').length, p = e.children.filter(c => c.status === 'inprogress').length;
              return (
                <li key={e.key}>
                  <IssueLink issueKey={e.key} className="flex items-center gap-2 text-sm hover:underline">
                    <TypeIcon type="epic" /><span className="truncate flex-1 text-text">{tx(e.title)}</span><Lozenge status={e.status} />
                  </IssueLink>
                  <div className="flex h-1.5 rounded-full overflow-hidden bg-todoBg mt-1.5" aria-label={t.done(d, n)}>
                    <span className="bg-[#22A06B]" style={{ width: `${(d / n) * 100}%` }} />
                    <span className="bg-[#1D7AFC]" style={{ width: `${(p / n) * 100}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card title={t.skills}>
          <div className="flex flex-wrap gap-1.5">{skills[language].map(s => <Label key={s}>{s}</Label>)}</div>
          <p className="text-xs font-semibold uppercase text-subtle mt-5 mb-2">{t.languages}</p>
          <ul className="text-sm space-y-1">
            {languages[language].map(([l, lvl]) => <li key={l}><span className="font-medium">{l}</span> <span className="text-subtle">· {lvl}</span></li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
