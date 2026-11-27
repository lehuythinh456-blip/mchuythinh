import { ZaloIcon } from "./icons/SocialIcons";
import { site } from "@/lib/data";

export default function ZaloFloat() {
  return (
    <a
      href={site.zalo}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nhắn Zalo cho Huy Thịnh"
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-accent text-background shadow-lg shadow-accent/30 transition-transform duration-200 hover:scale-105 lg:hidden"
    >
      <ZaloIcon className="size-6" />
    </a>
  );
}
