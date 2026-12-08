import { CircleAlert, CircleCheck } from 'lucide-react';
import Button from '../ui/Button.jsx';

/** Shown after a form is submitted. Announced to screen readers via role="status". */
export default function FormSuccess({ result, message, onReset }) {
  const failed = !result.ok;
  const Icon = failed ? CircleAlert : CircleCheck;

  return (
    <div role="status" className="border border-charcoal/15 bg-white p-8 text-center sm:p-10">
      <Icon size={40} aria-hidden="true" className={`mx-auto ${failed ? 'text-red-700' : 'text-olive'}`} />
      <h3 className="mt-4 text-2xl">{failed ? 'We couldn’t send that' : 'Almost there'}</h3>
      <p className="mx-auto mt-3 max-w-md text-charcoal/75">
        {failed
          ? 'Something went wrong sending your enquiry. Please try again, or use the link below to reach the lodge directly.'
          : message}
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        {result.fallbackUrl && (
          <Button href={result.fallbackUrl} variant={failed ? 'primary' : 'olive'}>
            {failed || result.mode === 'whatsapp' ? 'Open WhatsApp' : 'Open email again'}
          </Button>
        )}
        <Button variant="outline" onClick={onReset}>
          {failed ? 'Back to the form' : 'Send another'}
        </Button>
      </div>
      {!failed && result.mode === 'whatsapp' && (
        <p className="mt-4 text-sm text-charcoal/60">If WhatsApp didn’t open, use the button above.</p>
      )}
    </div>
  );
}
