import Image from "next/image";
import { whatsappUrl } from "@/lib/whatsapp";

// The heading and button are part of the artwork, so the whole banner is one WhatsApp link.
export function TripBanner({ message }: { message: string }) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Led by mountaineers who grew up in these valleys. Ask on WhatsApp"
      className="group block overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-card)]"
    >
      <Image
        src="/banners/led-by-mountaineers.jpg"
        alt=""
        width={2000}
        height={1333}
        sizes="(min-width: 1024px) 560px, 100vw"
        className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
      />
    </a>
  );
}
