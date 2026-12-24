import { useForm, ValidationError } from '@formspree/react';
import { Avatar } from './Avatar.jsx';
import { links } from '../data/profile.js';

export function Contact() {
  const [state, submit] = useForm('xwpeekwz');
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div>
          <h2 id="contact-title">Tell me what you need built or taught</h2>
          <p>A few lines is enough: what your team does today, and what you want to be different.</p>
          <p>You can also email <a href={`mailto:${links.email}`}>{links.email}</a> or message me on <a href={links.linkedin}>LinkedIn</a>.</p>
          <Avatar pose="wave" />
        </div>
        {state.succeeded ? (
          <p className="sent" role="status">Message sent. I'll reply to the email address you gave.</p>
        ) : (
          <form onSubmit={submit}>
            <label>Name<input name="name" type="text" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <ValidationError className="error" field="email" prefix="Email" errors={state.errors} />
            <label>Message<textarea name="message" rows="5" required /></label>
            <ValidationError className="error" field="message" prefix="Message" errors={state.errors} />
            {state.errors && <p className="error" role="alert">The message wasn't sent. Check the fields, or email me instead.</p>}
            <button className="button" type="submit" disabled={state.submitting}>{state.submitting ? 'Sending' : 'Send message'}</button>
          </form>
        )}
      </div>
    </section>
  );
}
