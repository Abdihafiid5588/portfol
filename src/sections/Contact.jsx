import React, { useEffect, useRef, useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', honey: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [disabledUntil, setDisabledUntil] = useState(0);
  const liveRef = useRef(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email.';
    if (!form.message.trim()) e.message = 'Please enter a message.';
    return e;
  };

  useEffect(() => {
    if (status === 'success') {
      liveRef.current?.focus();
    }
  }, [status]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    setErrors(e2);
    if (Object.keys(e2).length > 0 || form.honey) return;
    setStatus('sending');
    // Simulate API or fallback to mailto on failure
    try {
      await new Promise((r) => setTimeout(r, 600));
      setStatus('success');
      setForm({ name: '', email: '', message: '', honey: '' });
      setDisabledUntil(Date.now() + 5000); // debounce
    } catch (err) {
      setStatus('error');
    }
  };

  const mailtoHref = `mailto:me@example.com?subject=${encodeURIComponent('Portfolio contact from ' + (form.name || ''))}&body=${encodeURIComponent(form.message + '\n\nReply to: ' + form.email)}`;
  const disabled = Date.now() < disabledUntil || status === 'sending';

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-semibold text-white mb-6">Contact</h2>
      <form onSubmit={onSubmit} noValidate className="glass rounded-xl p-6 max-w-2xl">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="text-sm">Name</label>
            <input id="name" name="name" value={form.name} onChange={onChange} className="mt-1 w-full px-3 py-2 rounded-md bg-white/5 border border-white/10" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
            {errors.name && <p id="name-err" className="text-xs text-accent mt-1">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className="text-sm">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={onChange} className="mt-1 w-full px-3 py-2 rounded-md bg-white/5 border border-white/10" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
            {errors.email && <p id="email-err" className="text-xs text-accent mt-1">{errors.email}</p>}
          </div>
        </div>
        <div className="mt-4">
          <label htmlFor="message" className="text-sm">Message</label>
          <textarea id="message" name="message" rows={5} value={form.message} onChange={onChange} className="mt-1 w-full px-3 py-2 rounded-md bg-white/5 border border-white/10" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined}></textarea>
          {errors.message && <p id="message-err" className="text-xs text-accent mt-1">{errors.message}</p>}
        </div>
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label>Leave this field empty<input type="text" tabIndex={-1} autoComplete="off" value={form.honey} onChange={onChange} name="honey" /></label>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <button type="submit" className="btn" disabled={disabled}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          <a href={mailtoHref} className="chip">or email me</a>
        </div>
        <p
          ref={liveRef}
          tabIndex={-1}
          aria-live="polite"
          className="mt-3 text-sm"
        >
          {status === 'success' ? 'Thanks! Your message was sent. I will get back to you soon.' : status === 'error' ? 'Something went wrong. Please use the email link.' : ''}
        </p>
      </form>
    </section>
  );
}
