import { FaWhatsapp } from 'react-icons/fa';
import { contact } from '../data/contact.js';

export default function WhatsAppFloat() {
  const href = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`;

  return (
    <a className="whatsapp-float" href={href} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp">
      <FaWhatsapp size={26} />
      <span className="whatsapp-float-label">¿Conversamos?</span>
    </a>
  );
}