import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "919999999999"; // placeholder
const WHATSAPP_MSG = encodeURIComponent("Hi! I'd like to know more about Maths Seekhlo for my child.");

export const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;

type Size = "default" | "sm" | "lg" | "xl" | "icon";
export const WhatsAppButton = ({ children = "Message us on WhatsApp", size = "lg" as Size, variant = "whatsapp" as const }: { children?: React.ReactNode; size?: Size; variant?: "whatsapp" | "outline" | "hero" | "cta" }) => (
  <Button variant={variant} size={size} asChild>
    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
      <MessageCircle className="h-5 w-5" />
      {children}
    </a>
  </Button>
);
