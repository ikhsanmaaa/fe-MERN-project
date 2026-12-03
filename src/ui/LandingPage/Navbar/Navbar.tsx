"use client";

import { Fragment, useState } from "react";
import {
  Avatar,
  Button,
  ButtonProps,
  Chip,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Input,
  Listbox,
  ListboxItem,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  Spinner,
} from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import { BUTTON_ITEMS, NAV_ITEMS } from "../LandingPageLayout.constant";
import { cn } from "@/utils/cn";
import { usePathname } from "next/navigation";
import { CiSearch } from "react-icons/ci";
import { signOut, useSession } from "next-auth/react";
import useLandingPageLayoutNavbar from "../useLandingPageLayoutNavbar";
import useChangeUrl from "@/hooks/useChangeUrl";
import { IEvent } from "@/types/Event";
import { FaChevronDown } from "react-icons/fa";

const LandingPageNavbar = () => {
  const pathname = usePathname();
  const session = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const {
    dataProfile,
    dataEventSearch,
    isLoadingEventSearch,
    isRefetchingEventSearch,
    search,
    setSearch,
    handleSearch,
  } = useLandingPageLayoutNavbar();

  const { handleClearSearch } = useChangeUrl();
  const isAdmin = dataProfile?.role === "admin";

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <Navbar
      maxWidth="xl"
      isBordered
      isBlurred={false}
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      className="border-zinc-200 bg-white"
    >
      <div className="flex items-center gap-8">
        <NavbarBrand as={Link} href="/" onClick={closeMenu}>
          <Image
            src="/images/general/logo.png"
            alt="Acara home"
            width={100}
            height={50}
            className="h-9 w-auto object-contain"
          />
        </NavbarBrand>

        <NavbarContent className="hidden gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavbarItem key={`nav-${item.label}`}>
              <Link
                href={item.href}
                className={cn(
                  "inline-flex min-h-[44px] items-center text-sm font-semibold transition-colors hover:text-[#D91B42]",
                  pathname === item.href
                    ? "text-[#D91B42]"
                    : "text-zinc-700",
                )}
              >
                {item.label}
              </Link>
            </NavbarItem>
          ))}

          <NavbarItem>
            <Dropdown>
              <DropdownTrigger>
                <Button
                  disableRipple
                  endContent={
                    <FaChevronDown
                      size={12}
                      aria-hidden="true"
                      className="ml-1 transition-transform group-data-[open=true]:rotate-180"
                    />
                  }
                  className={cn(
                    "min-h-[44px] min-w-0 bg-transparent px-0 text-sm font-semibold hover:text-[#D91B42]",
                    pathname.startsWith("/about")
                      ? "text-[#D91B42]"
                      : "text-zinc-700",
                  )}
                  radius="none"
                  variant="light"
                >
                  About
                </Button>
              </DropdownTrigger>

              <DropdownMenu
                aria-label="About menu"
                itemClasses={{
                  base: "data-[hover=true]:text-[#D91B42]",
                }}
              >
                <DropdownItem key="tech" as={Link} href="/about/tech">
                  Tech Used
                </DropdownItem>
                <DropdownItem
                  key="swagger-docs"
                  as="a"
                  href="https://mern-project-gamma-jet.vercel.app/api-docs/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Swagger Docs
                </DropdownItem>
                <DropdownItem key="creator" as={Link} href="/about/creator">
                  Creator
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
        </NavbarContent>
      </div>

      <NavbarContent justify="end" className="gap-3">
        <NavbarItem className="relative hidden lg:flex">
          <Input
            isClearable
            aria-label="Search events"
            className="w-[280px]"
            placeholder="Search events..."
            startContent={<CiSearch aria-hidden="true" size={18} />}
            value={search}
            onChange={handleSearch}
            onKeyDown={(e) => {
              if (e.key === "Escape") setSearch("");
            }}
            onClear={() => {
              setSearch("");
              handleClearSearch();
            }}
          />

          {search.trim() !== "" && (
            <div className="absolute right-0 top-12 z-50 w-full rounded-xl border border-zinc-200 bg-white shadow-lg">
              {isLoadingEventSearch || isRefetchingEventSearch ? (
                <div className="flex justify-center p-4">
                  <Spinner size="sm" color="danger" aria-label="Searching events" />
                </div>
              ) : dataEventSearch?.length ? (
                <Listbox
                  items={dataEventSearch}
                  aria-label="Event search results"
                  onAction={() => setSearch("")}
                >
                  {(item: IEvent) => (
                    <ListboxItem
                      key={item._id}
                      as={Link}
                      href={`/event/${item.slug}`}
                    >
                      <div className="flex items-center gap-3">
                        <Image
                          src={`${item.banner}`}
                          alt={item.name}
                          width={100}
                          height={56}
                          className="h-10 w-16 shrink-0 rounded-md object-cover"
                        />
                        <p className="line-clamp-2 text-sm font-medium text-zinc-800">
                          {item.name}
                        </p>
                      </div>
                    </ListboxItem>
                  )}
                </Listbox>
              ) : (
                <div className="p-4 text-sm text-zinc-600">
                  No matching events found.
                </div>
              )}
            </div>
          )}
        </NavbarItem>

        {session.status === "authenticated" ? (
          <NavbarItem className="hidden lg:block">
            <Dropdown>
              <DropdownTrigger>
                <button
                  type="button"
                  aria-label="Open account menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full"
                >
                  <Avatar
                    src={dataProfile?.profilePicture}
                    showFallback
                    name={dataProfile?.fullName}
                  />
                </button>
              </DropdownTrigger>
              <DropdownMenu aria-label="Account navigation">
                <DropdownItem key="role" isReadOnly className="opacity-100">
                  <Chip
                    avatar={
                      <Avatar
                        name={dataProfile?.username}
                        src={dataProfile?.profilePicture}
                      />
                    }
                    color={
                      dataProfile?.role === "member" ? "warning" : "danger"
                    }
                    variant="flat"
                  >
                    {dataProfile?.role}
                  </Chip>
                </DropdownItem>
                {isAdmin ? (
                  <>
                    <DropdownItem key="event" as={Link} href="/admin/event">
                      Event
                    </DropdownItem>
                    <DropdownItem
                      key="category"
                      as={Link}
                      href="/admin/category"
                    >
                      Category
                    </DropdownItem>
                    <DropdownItem key="banner" as={Link} href="/admin/banners">
                      Banner
                    </DropdownItem>
                    <DropdownItem
                      key="transaction"
                      as={Link}
                      href="/admin/transaction"
                    >
                      Transaction
                    </DropdownItem>
                  </>
                ) : (
                  <>
                    <DropdownItem
                      key="member-transaction"
                      as={Link}
                      href="/member/transaction"
                    >
                      Transaction
                    </DropdownItem>
                    <DropdownItem
                      key="profile"
                      as={Link}
                      href="/member/profile"
                    >
                      Profile
                    </DropdownItem>
                  </>
                )}

                <DropdownItem
                  key="signout"
                  color="danger"
                  onPress={() => signOut()}
                >
                  Logout
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarItem>
        ) : (
          <div className="hidden items-center gap-3 lg:flex">
            {BUTTON_ITEMS.map((item) => (
              <NavbarItem key={`button-${item.label}`}>
                <Button
                  as={Link}
                  color="danger"
                  href={item.href}
                  variant={item.variant as ButtonProps["variant"]}
                  className="min-h-[44px] font-semibold"
                >
                  {item.label}
                </Button>
              </NavbarItem>
            ))}
          </div>
        )}

        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="h-11 w-11 lg:hidden"
        />
      </NavbarContent>

      <NavbarMenu className="gap-3 bg-white pt-6">
        {NAV_ITEMS.map((item) => (
          <NavbarMenuItem key={`mobile-nav-${item.label}`}>
            <Link
              href={item.href}
              onClick={closeMenu}
              className={cn(
                "flex min-h-[44px] items-center text-base font-semibold text-zinc-700 hover:text-[#D91B42]",
                pathname === item.href && "text-[#D91B42]",
              )}
            >
              {item.label}
            </Link>
          </NavbarMenuItem>
        ))}

        <NavbarMenuItem>
          <Link
            href="/about/tech"
            onClick={closeMenu}
            className="flex min-h-[44px] items-center text-base font-medium text-zinc-700 hover:text-[#D91B42]"
          >
            Tech Used
          </Link>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <Link
            href="/about/creator"
            onClick={closeMenu}
            className="flex min-h-[44px] items-center text-base font-medium text-zinc-700 hover:text-[#D91B42]"
          >
            Creator
          </Link>
        </NavbarMenuItem>
        <NavbarMenuItem>
          <a
            href="https://mern-project-gamma-jet.vercel.app/api-docs/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="flex min-h-[44px] items-center text-base font-medium text-zinc-700 hover:text-[#D91B42]"
          >
            Swagger Docs
          </a>
        </NavbarMenuItem>

        {session.status === "authenticated" ? (
          <Fragment>
            {isAdmin ? (
              <>
                <NavbarMenuItem>
                  <Link
                    href="/admin/event"
                    onClick={closeMenu}
                    className="flex min-h-[44px] items-center text-base font-semibold text-zinc-800 hover:text-[#D91B42]"
                  >
                    Admin Events
                  </Link>
                </NavbarMenuItem>
                <NavbarMenuItem>
                  <Link
                    href="/admin/category"
                    onClick={closeMenu}
                    className="flex min-h-[44px] items-center text-base font-semibold text-zinc-800 hover:text-[#D91B42]"
                  >
                    Admin Categories
                  </Link>
                </NavbarMenuItem>
                <NavbarMenuItem>
                  <Link
                    href="/admin/banners"
                    onClick={closeMenu}
                    className="flex min-h-[44px] items-center text-base font-semibold text-zinc-800 hover:text-[#D91B42]"
                  >
                    Admin Banners
                  </Link>
                </NavbarMenuItem>
                <NavbarMenuItem>
                  <Link
                    href="/admin/transaction"
                    onClick={closeMenu}
                    className="flex min-h-[44px] items-center text-base font-semibold text-zinc-800 hover:text-[#D91B42]"
                  >
                    Admin Transactions
                  </Link>
                </NavbarMenuItem>
              </>
            ) : (
              <>
                <NavbarMenuItem>
                  <Link
                    href="/member/transaction"
                    onClick={closeMenu}
                    className="flex min-h-[44px] items-center text-base font-semibold text-zinc-800 hover:text-[#D91B42]"
                  >
                    My Transactions
                  </Link>
                </NavbarMenuItem>
                <NavbarMenuItem>
                  <Link
                    href="/member/profile"
                    onClick={closeMenu}
                    className="flex min-h-[44px] items-center text-base font-semibold text-zinc-800 hover:text-[#D91B42]"
                  >
                    Profile
                  </Link>
                </NavbarMenuItem>
              </>
            )}

            <NavbarMenuItem>
              <Button
                color="danger"
                onPress={() => {
                  closeMenu();
                  signOut();
                }}
                className="mt-2 min-h-[44px] w-full font-semibold"
                variant="bordered"
              >
                Logout
              </Button>
            </NavbarMenuItem>
          </Fragment>
        ) : (
          <div className="mt-2 flex flex-col gap-3">
            {BUTTON_ITEMS.map((item) => (
              <NavbarMenuItem key={`mobile-button-${item.label}`}>
                <Button
                  as={Link}
                  color="danger"
                  href={item.href}
                  onPress={closeMenu}
                  fullWidth
                  variant={item.variant as ButtonProps["variant"]}
                  className="min-h-[44px] font-semibold"
                >
                  {item.label}
                </Button>
              </NavbarMenuItem>
            ))}
          </div>
        )}
      </NavbarMenu>
    </Navbar>
  );
};

export default LandingPageNavbar;
