import { MessageCircle, Phone } from "lucide-react";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://wa.me/919999999999?text=Hi! I want to order from Raju Lassi & Mithai Shop"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        data-ocid="whatsapp.button"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <a
        href="tel:+919999999999"
        className="w-12 h-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center shadow-lg transition-transform hover:scale-110"
        data-ocid="call.button"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
