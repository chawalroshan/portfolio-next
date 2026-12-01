import { FaWhatsapp } from 'react-icons/fa';
import { WHATSAPP_URL } from '@/lib/site-config';

/**
 * WhatsAppFloat — floating WhatsApp contact action, bottom-right corner.
 * Paradise-spa style FAB: solid WhatsApp-green circle, white chat glyph,
 * soft expanding pulse ring, gentle hover lift. Deep-links to the visitor's
 * WhatsApp via wa.me/<number> (see src/lib/site-config.ts).
 */
export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-[55] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 transition-transform duration-300 hover:scale-105 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:bottom-8 sm:right-8"
    >
      {/* Soft expanding pulse ring */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping motion-reduce:animate-none"
      />
      <FaWhatsapp size={26} color="#fff" />
    </a>
  );
}
