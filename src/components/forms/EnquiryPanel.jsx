import { useId, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookingEnquiryForm from './BookingEnquiryForm.jsx';
import ContactForm from './ContactForm.jsx';

const tabs = [
  { key: 'stay', label: 'Enquire about a stay' },
  { key: 'message', label: 'Send a message' },
];

/** Tabbed panel used on the Contact page: booking enquiry | general message. */
export default function EnquiryPanel() {
  const uid = useId();
  const [params] = useSearchParams();
  const [active, setActive] = useState(params.get('tab') === 'message' ? 'message' : 'stay');

  const onKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = active === 'stay' ? 'message' : 'stay';
    setActive(next);
    document.getElementById(`${uid}-tab-${next}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Enquiry type" className="flex border-b border-charcoal/15" onKeyDown={onKeyDown}>
        {tabs.map((tab) => {
          const selected = active === tab.key;
          return (
            <button
              key={tab.key}
              id={`${uid}-tab-${tab.key}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${uid}-panel-${tab.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.key)}
              className={`-mb-px border-b-2 px-4 py-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.12em] transition-colors sm:px-6 ${
                selected ? 'border-gold text-charcoal' : 'border-transparent text-charcoal/55 hover:text-charcoal'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel-${active}`}
        aria-labelledby={`${uid}-tab-${active}`}
        className="pt-8"
      >
        {active === 'stay' ? <BookingEnquiryForm /> : <ContactForm />}
      </div>
    </div>
  );
}
