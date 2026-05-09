import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_NUMBER_LINK } from "@/lib/leads";

const WHATSAPP_MSG = encodeURIComponent("Hi! I'd like to know more about Maths Seekhlo for my child.");

export const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER_LINK}?text=${WHATSAPP_MSG}`;

type Size = "default" | "sm" | "lg" | "xl" | "icon";

type WhatsAppButtonProps = {
  children?: ReactNode;
  size?: Size;
  variant?: "whatsapp" | "outline" | "hero" | "cta";
};

export const WhatsAppButton = ({
  children = "Message us on WhatsApp",
  size = "lg",
  variant = "whatsapp",
}: WhatsAppButtonProps) => (
  <Button variant={variant} size={size} asChild>
    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
      <MessageCircle className="h-5 w-5" />
      {children}
    </a>
  </Button>
);
