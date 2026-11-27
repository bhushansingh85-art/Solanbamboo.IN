'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

function ContactForm() {
  const params = useSearchParams();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: params.get('product')
      ? `I'm interested in ${params.get('product')}.`
      : '',
  });

  function update(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      'Furniture enquiry — Solan Bamboo Furniture'
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`
    );
    window.location.href = `mailto:hello@solanbamboofurniture.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className="contact-page section-pad">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">
            <span /> WE'D LOVE TO HEAR FROM YOU
          </p>
          <h1>
            Let's talk
            <br />
            <em>furniture.</em>
          </h1>
          <p className="contact-lead">
            Have a question about a piece, a custom requirement or simply want
            to say hello? Send us a note.
          </p>
          <div className="contact-location">
            <span>VISIT / FIND US</span>
            <p>
              Solan, Himachal Pradesh
              <br />
              India
            </p>
          </div>
          <div className="contact-location">
            <span>EMAIL</span>
            <p>hello@solanbamboofurniture.com</p>
            <small>
              Replace this demo email with your official business email before
              launch.
            </small>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h2>Send an enquiry</h2>
          <label>
            Your name
            <input
              name="name"
              required
              value={form.name}
              onChange={update}
              placeholder="How should we address you?"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              required
              value={form.email}
              onChange={update}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Phone number <span>(optional)</span>
            <input
              name="phone"
              value={form.phone}
              onChange={update}
              placeholder="Your contact number"
            />
          </label>
          <label>
            Your message
            <textarea
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={update}
              placeholder="Tell us what you have in mind..."
            />
          </label>
          <button className="button button-dark" type="submit">
            Send enquiry <ArrowUpRight size={17} />
          </button>
          {sent && (
            <p className="form-note">
              <CheckCircle2 size={16} /> Your email app should open with the
              enquiry ready to send.
            </p>
          )}
          <p className="form-disclaimer">
            This starter form opens the visitor's email app. Connect a secure
            backend or Firebase Cloud Function to collect enquiries directly on
            the website.
          </p>
        </form>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <Suspense
      fallback={
        <section className="contact-page section-pad">
          <div className="container">Loading...</div>
        </section>
      }
    >
      <ContactForm />
    </Suspense>
  );
}
