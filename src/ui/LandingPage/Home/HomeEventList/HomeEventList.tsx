import { IEvent } from "@/types/Event";
import Link from "next/link";
import CardEvent from "../CardEvent/CardEvent";
import { Skeleton } from "@heroui/react";

interface PropTypes {
  title: string;
  subtitle?: string;
  events?: IEvent[];
  isLoading: boolean;
  isError?: boolean;
  urlMore: string;
  variant?: "featured" | "grid";
}

const HomeEventList = ({
  title,
  subtitle,
  events = [],
  isLoading,
  isError,
  urlMore = "/event",
  variant = "grid",
}: PropTypes) => {
  const isFeaturedLayout = variant === "featured" && events.length > 1;

  return (
    <section aria-labelledby={`heading-${title.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id={`heading-${title.toLowerCase().replace(/\s+/g, "-")}`}
            className="text-2xl font-extrabold tracking-tight text-[#141417] sm:text-3xl"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm text-zinc-600 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
        <Link
          href={urlMore}
          className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-[#D91B42] transition-colors hover:bg-[#D91B42]/10"
        >
          See all events
        </Link>
      </div>

      {isLoading ? (
        variant === "featured" ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Skeleton className="h-[380px] w-full rounded-2xl lg:col-span-7" />
            <div className="flex flex-col gap-4 lg:col-span-5">
              <Skeleton className="h-[116px] w-full rounded-xl" />
              <Skeleton className="h-[116px] w-full rounded-xl" />
              <Skeleton className="h-[116px] w-full rounded-xl" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-[290px] w-full rounded-xl"
              />
            ))}
          </div>
        )
      ) : isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-900">
          Could not load {title.toLowerCase()} right now. Refresh the page or{" "}
          <Link href="/event" className="font-semibold underline">
            open the event catalog
          </Link>
          .
        </div>
      ) : events.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#141417]">
            No {title.toLowerCase()} published yet.
          </p>
          <p className="mt-1 text-sm text-zinc-600">
            Check the full catalog to see all upcoming shows.
          </p>
          <Link
            href="/event"
            className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#D91B42] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B91538]"
          >
            Browse Event Catalog
          </Link>
        </div>
      ) : isFeaturedLayout ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CardEvent event={events[0]} variant="spotlight" />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5">
            {events.slice(1, 4).map((event) => (
              <CardEvent
                key={`card-event-${event._id}`}
                event={event}
                variant="compact"
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event) => (
            <CardEvent event={event} key={`card-event-${event._id}`} />
          ))}
        </div>
      )}
    </section>
  );
};

export default HomeEventList;
