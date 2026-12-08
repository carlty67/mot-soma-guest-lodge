import { useEffect, useId, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import TextField from './TextField.jsx';
import FormSuccess from './FormSuccess.jsx';
import Button from '../ui/Button.jsx';
import { rooms } from '../../data/rooms.js';
import { publishable } from '../../lib/content.js';
import { submitCopy, submitEnquiry } from '../../lib/submit.js';

/** Today as YYYY-MM-DD in the visitor's local time (for date `min`) */
function isoToday(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function addDay(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const next = new Date(y, m - 1, d + 1);
  next.setMinutes(next.getMinutes() - next.getTimezoneOffset());
  return next.toISOString().slice(0, 10);
}

const emptyValues = {
  name: '',
  checkIn: '',
  checkOut: '',
  guests: '2',
  room: '',
  contact: '',
  message: '',
};

function validate(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!v.checkIn) errors.checkIn = 'Please choose a check-in date.';
  else if (v.checkIn < isoToday()) errors.checkIn = 'Check-in can’t be in the past.';
  if (!v.checkOut) errors.checkOut = 'Please choose a check-out date.';
  else if (v.checkIn && v.checkOut <= v.checkIn) errors.checkOut = 'Check-out must be after check-in.';
  const guests = Number(v.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 30) errors.guests = 'Enter a number of guests from 1 to 30.';
  return errors;
}

/**
 * Booking ENQUIRY form (not a live booking engine).
 * Collects: name, check-in, check-out, guests, room preference, message.
 * What happens on submit is configured in src/data/site.js → forms.mode
 * and implemented in src/lib/submit.js.
 *
 * A room can be pre-selected with /accommodation?room=<room id>#enquire
 */
export default function BookingEnquiryForm({ className = '' }) {
  const uid = useId();
  const formRef = useRef(null);
  const [params] = useSearchParams();
  const roomOptions = publishable(rooms);

  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  // Pre-select a room from the URL (?room=room-type-1)
  useEffect(() => {
    const wanted = rooms.find((r) => r.id === params.get('room'));
    if (wanted) setValues((v) => ({ ...v, room: wanted.name }));
  }, [params]);

  const id = (field) => `${uid}-${field}`;
  const change = (field, value) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    // Called synchronously so the WhatsApp window isn't blocked as a pop-up.
    submitEnquiry('booking', { ...values, room: values.room || 'No preference' }).then(setResult);
  };

  if (result) {
    return (
      <FormSuccess
        result={result}
        message={submitCopy.success}
        onReset={() => {
          setResult(null);
          setValues(emptyValues);
        }}
      />
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={className}>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          className="sm:col-span-2"
          id={id('name')}
          name="name"
          label="Guest name"
          required
          autoComplete="name"
          value={values.name}
          onChange={change}
          error={errors.name}
        />
        <TextField
          id={id('checkIn')}
          name="checkIn"
          type="date"
          label="Check-in"
          required
          min={isoToday()}
          value={values.checkIn}
          onChange={change}
          error={errors.checkIn}
        />
        <TextField
          id={id('checkOut')}
          name="checkOut"
          type="date"
          label="Check-out"
          required
          min={values.checkIn ? addDay(values.checkIn) : isoToday(1)}
          value={values.checkOut}
          onChange={change}
          error={errors.checkOut}
        />
        <TextField
          id={id('guests')}
          name="guests"
          type="number"
          inputMode="numeric"
          min="1"
          max="30"
          label="Number of guests"
          required
          value={values.guests}
          onChange={change}
          error={errors.guests}
        />
        <TextField as="select" id={id('room')} name="room" label="Room preference" value={values.room} onChange={change}>
          <option value="">No preference</option>
          {roomOptions.map((room) => (
            <option key={room.id} value={room.name}>
              {room.name}
            </option>
          ))}
        </TextField>
        <TextField
          className="sm:col-span-2"
          id={id('contact')}
          name="contact"
          label="Phone or email"
          autoComplete="email"
          hint="Optional — helps the lodge reply to you."
          value={values.contact}
          onChange={change}
        />
        <TextField
          as="textarea"
          rows={4}
          className="sm:col-span-2"
          id={id('message')}
          name="message"
          label="Additional message"
          placeholder="Anything we should know — arrival time, special requests, number of rooms…"
          value={values.message}
          onChange={change}
        />
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" icon={submitCopy.button.includes('WhatsApp') ? MessageCircle : undefined}>
          {submitCopy.button}
        </Button>
      </div>
      <p className="mt-4 max-w-xl text-sm text-charcoal/65">{submitCopy.note}</p>
    </form>
  );
}
