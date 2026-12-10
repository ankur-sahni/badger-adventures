import { buttonClass } from "@/components/Button";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/whatsapp";

export function FaqHelpCard({ message, className = "" }: { message?: string; className?: string }) {
  return (
    <aside
      aria-labelledby="faq-help-title"
      className={`rounded-[var(--radius-card)] border border-ice/70 bg-snow p-6 shadow-[var(--shadow-card)] sm:p-7 ${className}`}
    >
      <h3 id="faq-help-title" className="font-display text-2xl leading-tight">
        Still have questions?
      </h3>
      <p className="mt-2 text-copy leading-relaxed text-slate">
        Our team in Manali can help you choose a route, pick dates and plan what to pack.
      </p>
      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonClass} mt-5`}
      >
        <WhatsAppIcon className="size-5" />
        Chat with us
      </a>
    </aside>
  );
}
