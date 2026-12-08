import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../../lib/whatsapp.js';

/** Persistent WhatsApp shortcut — the most common way guests contact lodges. */
export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-olive text-white shadow-lg shadow-charcoal/30 ring-2 ring-white/70 transition-colors hover:bg-olive-deep"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
