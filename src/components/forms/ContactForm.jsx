import { useId, useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import TextField from './TextField.jsx';
import FormSuccess from './FormSuccess.jsx';
import Button from '../ui/Button.jsx';
import { conferences } from '../../data/conferences.js';
import { submitCopy, submitEnquiry } from '../../lib/submit.js';

const empty = { name: '', email: '', phone: '', eventType: '', eventDate: '', attendees: '', message: '' };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * General contact form, or — with variant="event" — an event enquiry form that
 * adds event type, date and number of guests. Submission: src/lib/submit.js.
 */
export default function ContactForm({ variant = 'general', className = '' }) {
  const isEvent = variant === 'event';
  const uid = useId();
  const formRef = useRef(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const id = (field) => `${uid}-${field}`;
  const change = (field, value) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const found = {};
    if (values.name.trim().length < 2) found.name = 'Please enter your name.';
    if (!emailPattern.test(values.email.trim())) found.email = 'Please enter a valid email address.';
    if (values.message.trim().length < 5) found.message = 'Please write a short message.';
    if (isEvent && values.attendees && Number(values.attendees) < 1) found.attendees = 'Enter a number of 1 or more.';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    submitEnquiry(isEvent ? 'event' : 'contact', values).then(setResult);
  };

  if (result) {
    return (
      <FormSuccess
        result={result}
        message={submitCopy.success}
        onReset={() => {
          setResult(null);
          setValues(empty);
        }}
      />
    );
  }

  const eventTypes = conferences.page.eventTypes.map((t) => t.title);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={className}>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id={id('name')}
          name="name"
          label="Your name"
          required
          autoComplete="name"
          value={values.name}
          onChange={change}
          error={errors.name}
        />
        <TextField
          id={id('email')}
          name="email"
          type="email"
          label="Email"
          required
          autoComplete="email"
          value={values.email}
          onChange={change}
          error={errors.email}
        />
        <TextField
          className={isEvent ? '' : 'sm:col-span-2'}
          id={id('phone')}
          name="phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          value={values.phone}
          onChange={change}
        />
        {isEvent && (
          <>
            <TextField as="select" id={id('eventType')} name="eventType" label="Type of event" value={values.eventType} onChange={change}>
              <option value="">Select…</option>
              {eventTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
              <option value="Other">Other</option>
            </TextField>
            <TextField id={id('eventDate')} name="eventDate" type="date" label="Preferred date" value={values.eventDate} onChange={change} />
            <TextField
              id={id('attendees')}
              name="attendees"
              type="number"
              inputMode="numeric"
              min="1"
              label="Expected guests"
              value={values.attendees}
              onChange={change}
              error={errors.attendees}
            />
          </>
        )}
        <TextField
          as="textarea"
          rows={5}
          className="sm:col-span-2"
          id={id('message')}
          name="message"
          label="Message"
          required
          value={values.message}
          onChange={change}
          error={errors.message}
        />
      </div>
      <div className="mt-7">
        <Button type="submit" icon={submitCopy.button.includes('WhatsApp') ? MessageCircle : undefined}>
          {isEvent ? submitCopy.button : submitCopy.button.replace('Enquiry', 'Message')}
        </Button>
      </div>
      {submitCopy.note && <p className="mt-4 max-w-xl text-sm text-charcoal/65">{submitCopy.note}</p>}
    </form>
  );
}
