import { IEvent } from "@/types/Event";
import { cn } from "@/utils/cn";
import { convertTime } from "@/utils/date";
import Image from "next/image";
import Link from "next/link";
import { FaCalendarAlt } from "react-icons/fa";

interface PropTypes {
  event: IEvent;
  className?: string;
  variant?: "default" | "spotlight" | "compact";
}

const CardEvent = ({ event, className, variant = "default" }: PropTypes) => {
  const bannerSrc =
    typeof event?.banner === "string" && event.banner
      ? event.banner
      : "/images/general/logo.png";

  if (variant === "spotlight") {
    return (
      <Link
        href={`/event/${event.slug}`}
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md",
          className,
        )}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
          <Image
            alt={event.name || "Event cover"}
            src={bannerSrc}
            width={1280}
            height={800}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute left-4 top-4 rounded-md bg-[#141417]/85 px-2.5 py-1 text-xs font-semibold text-white">
            {event.isOnline ? "Online" : "In-Person"}
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-4 p-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-600">
              <FaCalendarAlt aria-hidden="true" className="text-[#D91B42]" />
              <span>{convertTime(`${event.startDate}`)}</span>
            </div>
            <h3 className="line-clamp-2 text-2xl font-bold text-[#141417] transition-colors group-hover:text-[#D91B42]">
              {event.name}
            </h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600">
              {event.description}
            </p>
          </div>
          <span className="inline-flex items-center text-sm font-semibold text-[#D91B42]">
            View tickets and details
          </span>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={`/event/${event.slug}`}
        className={cn(
          "group flex items-stretch gap-4 overflow-hidden rounded-xl border border-zinc-200 bg-white p-3 transition-all duration-200 hover:border-zinc-300 hover:shadow-sm",
          className,
        )}
      >
        <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg bg-zinc-900 sm:h-28 sm:w-40">
          <Image
            alt={event.name || "Event cover"}
            src={bannerSrc}
            width={640}
            height={360}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
          <div className="space-y-1">
            <span className="inline-block text-xs font-semibold text-zinc-600">
              {event.isOnline ? "Online" : "In-Person"}
            </span>
            <h3 className="line-clamp-1 text-base font-bold text-[#141417] transition-colors group-hover:text-[#D91B42]">
              {event.name}
            </h3>
            <p className="line-clamp-2 text-xs leading-relaxed text-zinc-600">
              {event.description}
            </p>
          </div>
          <p className="text-xs font-medium text-zinc-500">
            {convertTime(`${event.startDate}`)}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/event/${event.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md",
        className,
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-zinc-900">
        <Image
          alt={event.name || "Event cover"}
          src={bannerSrc}
          width={960}
          height={540}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-md bg-[#141417]/85 px-2 py-0.5 text-xs font-semibold text-white">
          {event.isOnline ? "Online" : "In-Person"}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="space-y-1.5">
          <h3 className="line-clamp-1 text-base font-bold text-[#141417] transition-colors group-hover:text-[#D91B42]">
            {event.name}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-zinc-600">
            {event.description}
          </p>
        </div>
        <div className="flex items-center gap-2 border-t border-zinc-100 pt-3 text-xs font-medium text-zinc-600">
          <FaCalendarAlt aria-hidden="true" className="shrink-0 text-[#D91B42]" />
          <span className="truncate">{convertTime(`${event.startDate}`)}</span>
        </div>
      </div>
    </Link>
  );
};

export default CardEvent;
