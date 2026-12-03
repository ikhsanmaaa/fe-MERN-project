"use client";

import { useRef, useState } from "react";
import { IBannersPayload } from "@/types/Banner";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Skeleton } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { FaPause, FaPlay } from "react-icons/fa";

interface PropTypes {
  banners?: IBannersPayload[];
  isLoadingBanner: boolean;
  isErrorBanner?: boolean;
}

const HomeSlider = ({
  banners,
  isLoadingBanner,
  isErrorBanner,
}: PropTypes) => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const activeBanners = (banners ?? []).filter(
    (banner) => banner?.image && banner?.isShow !== false,
  );

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;
    if (!swiper?.autoplay) return;
    if (isPaused) {
      swiper.autoplay.start();
      setIsPaused(false);
    } else {
      swiper.autoplay.stop();
      setIsPaused(true);
    }
  };

  if (isLoadingBanner) {
    return (
      <section aria-label="Featured showcase">
        <Skeleton className="h-[360px] w-full rounded-2xl sm:h-[420px] lg:h-[480px]" />
      </section>
    );
  }

  return (
    <section
      aria-label="Featured showcase"
      className="relative overflow-hidden rounded-2xl bg-[#141417] text-white"
    >
      {activeBanners.length > 0 && !isErrorBanner ? (
        <div className="relative h-[360px] w-full sm:h-[420px] lg:h-[480px]">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            pagination={{
              dynamicBullets: true,
              clickable: true,
            }}
            loop={activeBanners.length > 1}
            modules={[Autoplay, Pagination]}
            className="h-full w-full"
            autoplay={
              activeBanners.length > 1
                ? {
                    delay: 4500,
                    disableOnInteraction: false,
                  }
                : false
            }
          >
            {activeBanners.map((banner, index) => (
              <SwiperSlide key={banner._id} className="relative h-full w-full">
                <Image
                  src={String(banner.image)}
                  alt={banner.title || "Featured event banner"}
                  width={1920}
                  height={800}
                  priority={index === 0}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141417]/90 via-[#141417]/45 to-[#141417]/15"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end p-6 sm:p-10 lg:p-12">
            <div className="pointer-events-auto max-w-2xl space-y-4">
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                Live Concerts and Events Worth Showing Up For
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Browse upcoming concerts, festivals, and workshops across
                Indonesia and book verified tickets in minutes.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/event"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#D91B42] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B91538] active:scale-[0.99]"
                >
                  Browse Upcoming Events
                </Link>
                <Link
                  href="/event?isFeatured=true"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/40 bg-[#141417]/70 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-[#141417]/90"
                >
                  View Featured Lineup
                </Link>
              </div>
            </div>
          </div>

          {activeBanners.length > 1 && (
            <button
              type="button"
              onClick={toggleAutoplay}
              aria-label={
                isPaused ? "Play banner slideshow" : "Pause banner slideshow"
              }
              className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#141417]/70 text-white transition-colors hover:bg-[#141417]"
            >
              {isPaused ? (
                <FaPlay size={12} aria-hidden="true" />
              ) : (
                <FaPause size={12} aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      ) : (
        <div className="flex min-h-[320px] flex-col justify-end bg-[#141417] p-6 sm:min-h-[380px] sm:p-10 lg:p-12">
          <div className="max-w-2xl space-y-4">
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Live Concerts and Events Worth Showing Up For
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {isErrorBanner
                ? "Featured banners could not be loaded right now, but you can still browse all available events."
                : "Browse upcoming concerts, festivals, and workshops across Indonesia and book verified tickets in minutes."}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/event"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#D91B42] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B91538]"
              >
                Browse Upcoming Events
              </Link>
              <Link
                href="/event?isFeatured=true"
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/40 bg-transparent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                View Featured Lineup
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HomeSlider;
