import { Link } from 'react-router-dom';
import { useLanguage } from '@/lib/i18n';

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="py-16 text-center">
      <p className="text-text">{t.notFound}</p>
      <Link to="/" className="text-brand hover:underline text-sm mt-2 inline-block">{t.backSummary}</Link>
    </div>
  );
}
