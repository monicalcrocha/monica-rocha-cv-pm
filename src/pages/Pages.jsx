import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { recommendations } from '@/data/recommendations';
import { ViewHeader } from '@/components/ui';
import DocModal from '@/components/DocModal';

export default function Pages() {
  const { t, language } = useLanguage();
  const [params, setParams] = useSearchParams();
  const [doc, setDoc] = useState(null);
  const letters = recommendations[language];
  const sel = Math.min(Number(params.get('letter') || 0), letters.length - 1);
  const r = letters[sel];
  const pick = i => { const p = new URLSearchParams(params); p.set('letter', i); setParams(p, { replace: true }); };

  return (
    <div>
      <ViewHeader intro={t.pagesIntro} />
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6">
        <ul className="space-y-1" role="tablist" aria-orientation="vertical">
          {letters.map((l, i) => (
            <li key={i}>
              <button role="tab" aria-selected={sel === i} onClick={() => pick(i)}
                className={`w-full flex items-start gap-2 px-2 py-2 rounded text-left ${sel === i ? 'bg-selected text-selectedText' : 'hover:bg-neutralHover text-text'}`}>
                <FileText className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-medium truncate">{l.name}</span>
                  <span className="block text-xs text-subtle truncate">{l.company}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <article role="tabpanel" className="max-w-3xl">
          <p className="text-xs text-subtle">{t.lastUpdated} · {r.company}</p>
          <h2 className="text-2xl font-semibold text-text mt-1">{r.name}</h2>
          <p className="text-sm text-subtle mt-1">{r.role} · {r.company} · {r.relation}</p>
          <div className="text-[15px] text-text leading-7 whitespace-pre-line mt-6">{r.text}</div>
          {r.company === 'Houst' && <p className="text-xs text-subtle italic mt-3">{language === 'pt' ? 'Nota: a Houst é a empresa que adquiriu a Hostmaker.' : 'Note: Houst is the company that acquired Hostmaker.'}</p>}
          {language === 'pt' && recommendations.en[sel]?.text === r.text && <p className="text-xs text-subtle italic mt-2">{t.originalEnglish}</p>}
          <button onClick={() => setDoc({ url: r.documentUrl, title: `${t.letterFrom} ${r.name}` })}
            className="mt-6 h-8 px-3 rounded bg-neutralHover hover:bg-neutralPressed text-sm font-medium inline-flex items-center gap-1.5">
            <FileText className="w-4 h-4" aria-hidden="true" />{t.viewDoc}
          </button>
        </article>
      </div>
      <DocModal doc={doc} onClose={() => setDoc(null)} />
    </div>
  );
}
