import { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/profile';

const SERVICE_ID = 'service_xoa49ow';
const TEMPLATE_ID = 'template_b0e100k';
const PUBLIC_KEY = 'bGg0Iu7WJCRIrTkHv';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', company: '' });
  const [status, setStatus] = useState('idle');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.company) return;
    setStatus('sending');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message, to_email: profile.email },
        { publicKey: PUBLIC_KEY, limitRate: { id: 'contact', throttle: 30000 } },
      );
      setStatus('sent');
      setForm({ name: '', email: '', message: '', company: '' });
    } catch (err) {
      console.error('Error sending email:', err);
      setStatus('error');
    }
  };

  return (
    <section className="section container page">
      <h1 className="page-title">Contact</h1>
      <div className="contact-layout">
        <div>
          <p className="lead">Reach out about roles, collaborations, or questions — always happy to chat.</p>
          <ul className="contact-links">
            <li><a href={`mailto:${profile.email}`}><FaEnvelope /> {profile.email}</a></li>
            <li><a href={profile.github} target="_blank" rel="noopener noreferrer"><FaGithub /> github.com/DaltonShort</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><FaLinkedin /> linkedin.com/in/dalton-j-short</a></li>
          </ul>
        </div>
        <form className="card form" onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={onChange} required maxLength={100} autoComplete="name" />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={onChange} required maxLength={200} autoComplete="email" />
          </label>
          <label>
            Message
            <textarea name="message" rows={6} value={form.message} onChange={onChange} required maxLength={5000} />
          </label>
          <input className="hp" name="company" value={form.company} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'sent' && <p className="success" role="status">Message sent. I&apos;ll get back to you soon.</p>}
          {status === 'error' && <p className="error" role="alert">Failed to send. Please try again or email me directly.</p>}
        </form>
      </div>
    </section>
  );
}
