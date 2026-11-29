import { useEffect, useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useModal } from '@/lib/useModal';
import { postForm } from '@/lib/postForm';
import Turnstile, { turnstileEnabled } from '@/components/Turnstile';

const input = 'w-full h-9 px-2 rounded border-2 border-border bg-neutral text-sm text-text placeholder:text-subtlest hover:bg-neutralHover focus:outline-none focus:bg-white focus:border-brand';
const labelCls = 'block text-xs font-semibold text-subtle mb-1';
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const EMPTY = { name: '', email: '', company: '', phone: '', reason: '', feedback: '' };

function Req() { return <span className="text-danger" aria-hidden="true"> *</span>; }

export default function CreateModal({ open, onClose }) {
  const { t, language } = useLanguage();
  const ref = useModal(open, onClose);
  const [type, setType] = useState('contact');
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [token, setToken] = useState('');
  const [key, setKey] = useState(0);
  const [captchaFailed, setCaptchaFailed] = useState(false);
  const set = (f, v) => setForm(s => ({ ...s, [f]: v }));

  useEffect(() => { if (open) { setDone(false); setErrors({}); } }, [open]);
  if (!open) return null;

  const submit = async e => {
    e.preventDefault();
    const err = {};
    if (type === 'contact') {
      if (!form.name.trim()) err.name = t.errName;
      if (!isEmail(form.email)) err.email = t.errEmail;
      if (!form.company.trim()) err.company = t.errCompany;
    } else {
      if (!form.feedback.trim()) err.feedback = t.errFeedback;
      if (form.email.trim() && !isEmail(form.email)) err.email = t.errEmail;
    }
    if (turnstileEnabled && !token) err.submit = t.captcha;
    setErrors(err);
    if (Object.keys(err).length) return;
    setLoading(true);
    try {
      if (type === 'contact') await postForm('/api/contact', { name: form.name, email: form.email, company: form.company, phone: form.phone, reason: form.reason, token });
      else await postForm('/api/feedback', { feedback: form.feedback, email: form.email, token });
      setDone(true); setForm(EMPTY);
    } catch {
      setErrors({ submit: t.errSend });
    } finally {
      setLoading(false); setToken(''); setKey(k => k + 1);
    }
  };

  const field = (f, label, { req, type: inputType = 'text', ac } = {}) => (
    <div>
      <label htmlFor={`c-${f}`} className={labelCls}>{label}{req && <Req />}</label>
      <input id={`c-${f}`} type={inputType} autoComplete={ac} value={form[f]} onChange={e => set(f, e.target.value)} maxLength={200}
        aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `c-${f}-e` : undefined} className={input} />
      {errors[f] && <p id={`c-${f}-e`} role="alert" className="text-xs text-danger mt-1">{errors[f]}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-0 sm:p-6 bg-text/50 overflow-y-auto" onClick={onClose}>
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="create-title"
        className="bg-white sm:rounded-lg shadow-overlay w-full max-w-2xl min-h-screen sm:min-h-0 sm:my-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <h2 id="create-title" className="text-xl font-semibold">{t.createTitle}</h2>
          <button onClick={onClose} aria-label={t.close} className="p-1.5 rounded hover:bg-neutralHover text-subtle"><X className="w-5 h-5" aria-hidden="true" /></button>
        </div>
        {done ? (
          <div className="px-6 pb-6">
            <div role="status" className="rounded bg-doneBg/50 text-doneText p-4 text-sm flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />{type === 'contact' ? t.successContact : t.successFeedback}
            </div>
            <div className="flex justify-end mt-5"><button onClick={onClose} className="h-8 px-3 rounded bg-brand hover:bg-brandHover text-white text-sm font-medium">{t.close}</button></div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="px-6 pb-4 space-y-4">
              <p className="text-xs text-subtle">{t.requiredNote} <span className="text-danger">*</span></p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-space" className={labelCls}>{t.space}<Req /></label>
                  <div id="c-space" className={`${input} flex items-center gap-2 cursor-default`}>
                    <span className="w-4 h-4 rounded-sm bg-brand text-white text-[7px] font-bold flex items-center justify-center">MR</span>Mónica Rocha (MR)
                  </div>
                </div>
                <div>
                  <label htmlFor="c-type" className={labelCls}>{t.workType}<Req /></label>
                  <select id="c-type" value={type} onChange={e => { setType(e.target.value); setErrors({}); }} className={input}>
                    <option value="contact">{t.typeContact}</option>
                    <option value="feedback">{t.typeFeedback}</option>
                  </select>
                </div>
              </div>
              <hr className="border-border" />
              {type === 'contact' ? (<>
                <div className="grid sm:grid-cols-2 gap-4">
                  {field('name', t.name, { req: true, ac: 'name' })}
                  {field('email', t.email, { req: true, type: 'email', ac: 'email' })}
                  {field('company', t.company, { req: true, ac: 'organization' })}
                  {field('phone', t.phone, { type: 'tel', ac: 'tel' })}
                </div>
                <div>
                  <label htmlFor="c-reason" className={labelCls}>{t.reason}</label>
                  <textarea id="c-reason" rows={4} maxLength={5000} value={form.reason} onChange={e => set('reason', e.target.value)} placeholder={t.reasonPh} className={`${input} h-auto py-2 resize-y`} />
                </div>
              </>) : (<>
                <div>
                  <label htmlFor="c-feedback" className={labelCls}>{t.feedback}<Req /></label>
                  <textarea id="c-feedback" rows={5} maxLength={5000} value={form.feedback} onChange={e => set('feedback', e.target.value)} placeholder={t.feedbackPh}
                    aria-invalid={!!errors.feedback} className={`${input} h-auto py-2 resize-y`} />
                  {errors.feedback && <p role="alert" className="text-xs text-danger mt-1">{errors.feedback}</p>}
                </div>
                {field('email', t.emailOptional, { type: 'email', ac: 'email' })}
              </>)}
              <Turnstile key={key} onToken={setToken} language={language} onError={() => setCaptchaFailed(true)} />
              {captchaFailed && <p role="alert" className="text-sm text-danger">{t.captchaFailed}</p>}
              {errors.submit && <p role="alert" className="text-sm text-danger">{errors.submit}</p>}
            </div>
            <div className="flex justify-end gap-2 px-6 py-4 border-t border-border">
              <button type="button" onClick={onClose} className="h-8 px-3 rounded text-sm font-medium text-subtle hover:bg-neutralHover">{t.cancel}</button>
              <button type="submit" disabled={loading} className="h-8 px-3 rounded bg-brand hover:bg-brandHover disabled:opacity-60 text-white text-sm font-medium">{loading ? t.sending : t.createTitle}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
