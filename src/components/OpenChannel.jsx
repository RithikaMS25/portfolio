import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Send,
  Trash2,
  XCircle,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import MagneticButton from './MagneticButton.jsx';
import { AVAILABILITY, CONTACT_ROWS, LEETCODE_URL } from '../data/contact.js';

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  };
}

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

// Fill in from your EmailJS dashboard (https://dashboard.emailjs.com), or
// set VITE_EMAILJS_SERVICE_ID / VITE_EMAILJS_TEMPLATE_ID / VITE_EMAILJS_PUBLIC_KEY
// as environment variables at build time.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';
console.log("SERVICE:", import.meta.env.VITE_EMAILJS_SERVICE_ID);
console.log("TEMPLATE:", import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
console.log("KEY:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
function TerminalField({ label, name, value, onChange, type = 'text', textarea = false }) {
  const [focused, setFocused] = useState(false);
  const Tag = textarea ? 'textarea' : 'input';

  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 font-mono text-[12px] text-rust">
        <span>&gt;</span>
        {label}
      </span>
      <Tag
        name={name}
        type={textarea ? undefined : type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required
        rows={textarea ? 4 : undefined}
        placeholder={focused ? '' : `type ${label.toLowerCase()}...`}
        className={`w-full resize-none rounded-lg border bg-white/[0.02] px-3.5 py-2.5 font-mono text-[13px] text-ivory outline-none transition-all duration-300 placeholder:text-ivory/25 ${
          focused
            ? 'border-rust/60 shadow-[0_0_0_3px_rgba(230,126,34,0.12)]'
            : 'border-white/10'
        }`}
      />
    </label>
  );
}

export default function OpenChannel() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleClear() {
    setForm(EMPTY_FORM);
    setStatus('idle');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.warn(
        'EmailJS is not configured — set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY.'
      );
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus('success');
      setForm(EMPTY_FORM);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  function handleMouseMove(e) {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-ink-950 px-6 py-28 md:px-12"
    >
      <div className="grid-texture pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(230,126,34,0.07), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="float-a absolute left-[12%] top-[18%] h-1 w-1 rounded-full bg-rust/40" />
        <span className="float-b absolute left-[82%] top-[65%] h-1.5 w-1.5 rounded-full bg-gold/40" />
        <span className="float-a absolute left-[45%] top-[80%] h-1 w-1 rounded-full bg-sage/40" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <motion.div {...fadeUp()} className="mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-ivory/25" />
          <span className="font-mono text-[11px] uppercase tracking-wideish text-ivory/45">
            08 · Contact
          </span>
        </motion.div>

        <motion.h2
          {...fadeUp(0.05)}
          className="font-display text-4xl font-semibold tracking-tightest text-ivory md:text-6xl"
        >
          Contact
        </motion.h2>
        <motion.p {...fadeUp(0.1)} className="mt-4 max-w-md font-body text-ivory/55">
          Have an idea, opportunity, or collaboration? Let&rsquo;s build something meaningful
          together.
        </motion.p>

        <div className="mt-16 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-10">
          {/* ---------- Left: availability + link rows ---------- */}
          <div>
            <motion.h3
              {...fadeUp(0.15)}
              className="font-display text-2xl font-semibold tracking-tightest text-ivory md:text-3xl"
            >
              Let&rsquo;s Connect
            </motion.h3>

            <motion.ul {...fadeUp(0.2)} className="mt-6 space-y-2.5">
              {AVAILABILITY.map((item) => (
                <li key={item} className="flex items-center gap-2.5 font-body text-sm text-ivory/60">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-sage text-sage" />
                  {item}
                </li>
              ))}
            </motion.ul>

            <div className="mt-10 divide-y divide-white/[0.06] border-t border-white/[0.06]">
              {CONTACT_ROWS.map((row, i) => (
                <motion.a
                  key={row.id}
                  href={row.href ?? undefined}
                  download={row.download || undefined}
                  target={row.href?.startsWith('http') ? '_blank' : undefined}
                  rel={row.href?.startsWith('http') ? 'noreferrer' : undefined}
                  {...fadeUp(0.05 * i)}
                  className={`group flex items-center justify-between py-4 transition-colors ${
                    row.href ? 'hover:bg-white/[0.02]' : 'cursor-default'
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <row.icon
                      size={16}
                      className="text-ivory/40 transition-transform duration-300 group-hover:-rotate-6 group-hover:text-rust"
                    />
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-wideish text-ivory/35">
                        {row.label}
                      </span>
                      <span className="block font-body text-sm text-ivory/75">{row.value}</span>
                    </span>
                  </span>
                  {row.href && (
                    <ArrowUpRight
                      size={15}
                      className="translate-x-0 text-ivory/30 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:text-rust group-hover:opacity-100"
                    />
                  )}
                </motion.a>
              ))}

          
              
        
            </div>
          </div>

          {/* ---------- Right: terminal form ---------- */}
          <motion.div {...fadeUp(0.2)}>
            <div className="rounded-2xl border border-white/10 bg-ink-900/60">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
                <span className="h-2 w-2 rounded-full bg-rust/60" />
                <span className="h-2 w-2 rounded-full bg-gold/60" />
                <span className="h-2 w-2 rounded-full bg-sage/60" />
                <span className="ml-2 font-mono text-[11px] text-ivory/40">connection@portfolio</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 p-5">
                <TerminalField label="Name" name="name" value={form.name} onChange={handleChange} />
                <TerminalField
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                />
                <TerminalField
                  label="Subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                />
                <TerminalField
                  label="Message"
                  name="message"
                  textarea
                  value={form.message}
                  onChange={handleChange}
                />

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <MagneticButton
                    as="button"
                    type="submit"
                    disabled={status === 'sending'}
                    className="shine-hover inline-flex items-center gap-2 rounded-full bg-rust px-5 py-2.5 font-body text-sm font-semibold text-ink-950 disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={14} />
                      </>
                    )}
                  </MagneticButton>

                  <MagneticButton
                    as="button"
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-body text-sm font-semibold text-ivory/70"
                  >
                    <Trash2 size={14} />
                    Clear
                  </MagneticButton>
                </div>

                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 font-mono text-[12px] text-sage"
                  >
                    <CheckCircle2 size={14} />
                    Connection Established — thanks, I&rsquo;ll reply soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 font-mono text-[12px] text-rust"
                  >
                    <XCircle size={14} />
                    Transmission Failed — try email directly instead.
                  </motion.p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
