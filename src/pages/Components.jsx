import { Puzzle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { components } from '@/data/issues';
import { Avatar, ViewHeader } from '@/components/ui';

export default function Components() {
  const { t, tx } = useLanguage();
  return (
    <div>
      <ViewHeader intro={t.componentsIntro} />
      <div className="border border-border rounded-lg overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead className="bg-neutral text-left text-xs text-subtle">
            <tr>
              <th className="px-4 py-2 font-semibold w-64">{t.colComponent}</th>
              <th className="px-4 py-2 font-semibold">{t.colTools}</th>
              <th className="px-4 py-2 font-semibold w-44">{t.colLead}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {components.map(c => (
              <tr key={c.name}>
                <td className="px-4 py-3 font-medium text-text"><span className="inline-flex items-center gap-2"><Puzzle className="w-4 h-4 text-subtle" aria-hidden="true" />{c.name}</span></td>
                <td className="px-4 py-3 text-text">{tx(c.tools)}</td>
                <td className="px-4 py-3"><span className="inline-flex items-center gap-2 text-text"><Avatar size={24} />Mónica Rocha</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
