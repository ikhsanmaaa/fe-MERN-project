import { ICategory } from "@/types/Category";
import { Skeleton } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

interface PropTypes {
  Categories?: ICategory[];
  isLoading: boolean;
  isError?: boolean;
}

const HomeCategoryList = ({
  Categories = [],
  isLoading,
  isError,
}: PropTypes) => {
  return (
    <section
      aria-labelledby="heading-categories"
      className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="heading-categories"
            className="text-2xl font-extrabold tracking-tight text-[#141417] sm:text-3xl"
          >
            Browse by Category
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            Jump straight to the genre or format you want to attend.
          </p>
        </div>
        <Link
          href="/event"
          className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-[#D91B42] transition-colors hover:bg-[#D91B42]/10"
        >
          All categories
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton
              key={`list-category-skeleton-${i}`}
              className="h-24 rounded-xl"
            />
          ))}
        </div>
      ) : isError ? (
        <p className="text-sm text-red-700">
          Categories could not be loaded right now. Try browsing all events
          directly.
        </p>
      ) : Categories.length === 0 ? (
        <p className="text-sm text-zinc-600">
          No categories available yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {Categories.map((category) => (
            <Link
              key={`category-${category._id}`}
              href={`/event?category=${category._id}`}
              className="group flex min-h-[88px] items-center gap-3 rounded-xl border border-zinc-200 bg-[#FAF9F6] p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D91B42]/50 hover:bg-white hover:shadow-sm sm:gap-4 sm:p-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-2 ring-1 ring-zinc-200">
                <Image
                  src={String(category.icon)}
                  alt={`${category.name} icon`}
                  width={48}
                  height={48}
                  className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#141417] transition-colors group-hover:text-[#D91B42] sm:text-base">
                  {category.name}
                </p>
                {category.description && (
                  <p className="mt-0.5 line-clamp-1 text-xs text-zinc-600">
                    {category.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default HomeCategoryList;
