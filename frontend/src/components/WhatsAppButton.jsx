import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../services/orderService'

export default function WhatsAppButton() {
  return (
    <a href={whatsappUrl('Hello, I would like to enquire about The Taste of Kerala.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-4 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-lg shadow-black/30 transition hover:scale-105 md:left-6">
      <MessageCircle size={24} />
    </a>
  )
}
