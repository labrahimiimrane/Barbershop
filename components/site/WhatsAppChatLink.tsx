import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from "@/lib/whatsapp";

/** General-enquiry WhatsApp chat (no pre-filled message). */
export function WhatsAppChatLink({ className }: { className?: string }) {
  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_NUMBER)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5", className)}
    >
      <MessageCircle aria-hidden="true" />
      Message us on WhatsApp
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
