import { useState, type FormEvent } from 'react';
import { MapPin, Mail, Instagram, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Reveal } from '@/components/Reveal';

const ageGroups = ['Little Mudras (4–7)', 'Rising Dancers (8–15)', 'Moms & Me (Adults)', 'Online Sadhana'];
const experienceLevels = ['Complete beginner', 'Some dance experience', 'Trained in Odissi'];

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', age_group: ageGroups[0], experience: experienceLevels[0], message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    const { error } = await supabase.from('class_inquiries').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || null,
      age_group: form.age_group,
      experience: form.experience,
      message: form.message.trim() || null,
    });
    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong sending your inquiry. Please try again, or reach us on Instagram.');
      return;
    }
    setStatus('sent');
  }

  const inputClass =
    'w-full rounded-lg border border-temple-700 bg-temple-900/60 px-4 py-3 text-sm text-temple-100 placeholder:text-temple-400 outline-none transition-all duration-300 focus:border-sandal-400 focus:ring-1 focus:ring-sandal-400/50';

  return (
    <section id="contact" className="relative overflow-hidden bg-temple-950 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs uppercase tracking-widest2 text-sandal-400">
            Join the Family
          </p>
          <h2 className="font-display text-4xl font-medium text-temple-100 sm:text-5xl lg:text-6xl">
            Begin Your <span className="italic text-sandal-300">Journey</span>
          </h2>
          <div className="gold-line mx-auto mt-6 h-px w-40" />
          <p className="mt-6 text-base font-light text-temple-300">
            Tell us a little about yourself and we will reach out with class timings
            and a free trial session.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <Reveal>
            <div className="space-y-7">
              <a
                href="https://www.google.com/maps/search/Whitby+Ontario+Canada"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sandal-400/40 text-sandal-300 transition-colors group-hover:bg-sandal-400 group-hover:text-temple-950">
                  <MapPin size={18} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-temple-400">Studio</span>
                  <span className="mt-1 block text-sm text-temple-200 group-hover:text-sandal-300">
                    Whitby, Durham Region — Greater Toronto Area, Canada
                  </span>
                </span>
              </a>
              <a
                href="mailto:nrityasashstudio@gmail.com"
                className="group flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sandal-400/40 text-sandal-300 transition-colors group-hover:bg-sandal-400 group-hover:text-temple-950">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-temple-400">Email</span>
                  <span className="mt-1 block text-sm text-temple-200 group-hover:text-sandal-300">
                    nrityasashstudio@gmail.com
                  </span>
                </span>
              </a>
              <a
                href="https://www.instagram.com/nritya_sash_studio/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sandal-400/40 text-sandal-300 transition-colors group-hover:bg-sandal-400 group-hover:text-temple-950">
                  <Instagram size={18} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-temple-400">Instagram</span>
                  <span className="mt-1 block text-sm text-temple-200 group-hover:text-sandal-300">
                    @nritya_sash_studio
                  </span>
                </span>
              </a>

              <div className="rounded-xl border border-temple-800 bg-maroon-950/40 p-6">
                <p className="font-display text-lg italic leading-relaxed text-temple-200">
                  "Odissi is not just learned — it is absorbed, offered, and lived."
                </p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-sandal-400">
                  — Saswati Sahoo
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            {status === 'sent' ? (
              <div className="flex h-full min-h-[24rem] flex-col items-center justify-center rounded-2xl border border-sandal-400/40 bg-temple-900/40 p-10 text-center" style={{ animation: 'rise-in 0.6s ease' }}>
                <CheckCircle2 size={52} className="text-sandal-300" strokeWidth={1.5} />
                <h3 className="mt-6 font-display text-3xl text-temple-100">Dhanyabad!</h3>
                <p className="mt-3 max-w-sm text-sm font-light leading-relaxed text-temple-300">
                  Your inquiry has reached the studio. Saswati will personally reach out
                  soon with class details and your free trial session.
                </p>
                <button
                  onClick={() => {
                    setForm({ name: '', email: '', phone: '', age_group: ageGroups[0], experience: experienceLevels[0], message: '' });
                    setStatus('idle');
                  }}
                  className="mt-8 text-xs uppercase tracking-[0.18em] text-sandal-400 underline-offset-4 hover:underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-2xl border border-temple-800 bg-temple-900/40 p-7 backdrop-blur-sm sm:p-9">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-[0.15em] text-temple-300">Full Name *</label>
                    <input id="name" required minLength={2} maxLength={120} value={form.name} onChange={set('name')} placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-[0.15em] text-temple-300">Email *</label>
                    <input id="email" type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-xs uppercase tracking-[0.15em] text-temple-300">Phone</label>
                    <input id="phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="(905) 000-0000" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="age_group" className="mb-2 block text-xs uppercase tracking-[0.15em] text-temple-300">Class of Interest *</label>
                    <select id="age_group" value={form.age_group} onChange={set('age_group')} className={inputClass}>
                      {ageGroups.map((g) => <option key={g} value={g} className="bg-temple-900">{g}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="experience" className="mb-2 block text-xs uppercase tracking-[0.15em] text-temple-300">Dance Experience</label>
                    <select id="experience" value={form.experience} onChange={set('experience')} className={inputClass}>
                      {experienceLevels.map((l) => <option key={l} value={l} className="bg-temple-900">{l}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-[0.15em] text-temple-300">Message</label>
                    <textarea id="message" rows={4} value={form.message} onChange={set('message')} placeholder="Anything you'd like us to know..." className={`${inputClass} resize-none`} />
                  </div>
                </div>

                {status === 'error' && (
                  <p className="mt-5 rounded-lg border border-maroon-400/50 bg-maroon-950/60 px-4 py-3 text-sm text-maroon-200" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-maroon-500 py-4 text-sm uppercase tracking-[0.18em] text-temple-50 transition-all duration-300 hover:bg-maroon-600 hover:shadow-xl hover:shadow-maroon-950/60 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
