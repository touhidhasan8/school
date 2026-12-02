"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  BarsUnaligned,
  CircleXmark,
  ArrowUpRightFromSquare,
} from "@gravity-ui/icons";

import { authClient } from "@/lib/auth-client";

const navigation = [
  {
    title: "মূলপাতা",
    href: "/",
  },
  {
    title: "পরিচিতি",
    children: [
      { title: "আমাদের সম্পর্কে", href: "/about" },
      { title: "প্রধান শিক্ষকের বাণী", href: "/about/message" },
      { title: "লক্ষ্য ও উদ্দেশ্য", href: "/about/mission" },
      { title: "বিদ্যালয়ের ইতিহাস", href: "/about/history" },
    ],
  },
  {
    title: "জনবল",
    children: [
      { title: "শিক্ষকবৃন্দ", href: "/teachers" },
      { title: "কর্মচারীবৃন্দ", href: "/staff" },
    ],
  },
  {
    title: "শিক্ষার্থী",
    children: [
      { title: "শিক্ষার্থীদের তালিকা", href: "/students" },
      { title: "ভর্তি তথ্য", href: "/admission" },
    ],
  },
  {
    title: "পরীক্ষার ফলাফল",
    href: "/results",
  },
  {
    title: "ছবির গ্যালারি",
    href: "/gallery",
  },
  {
    title: "যোগাযোগ",
    href: "/contact",
  },
];

const NavbarHeader = () => {
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);

  // Better Auth Session
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // Logout Handler
  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        console.error("Logout failed:", error);
        return;
      }

      setMobileMenu(false);
      setActiveDropdown(null);
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  // Active Link
  const isLinkActive = (href) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Active Dropdown
  const isGroupActive = (children) => {
    if (!children) return false;
    return children.some((child) => isLinkActive(child.href));
  };

  // User Avatar
  const UserAvatar = ({ size = "h-9 w-9" }) => {
    const initial = user?.name?.charAt(0)?.toUpperCase() || "U";

    return (
      <div
        className={`${size} flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-default-200 bg-primary/10 text-sm font-bold text-primary`}
      >
        {user?.image ? (
          <Image
            src={user.image}
            alt={user.name || "User"}
            width={100}
            height={100}
            unoptimized
            className="h-full w-full object-cover"
          />
        ) : (
          initial
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background px-3 py-2">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-xl border border-default-200 bg-background px-4 py-3 shadow-sm">
        {/* Logo & School Name */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/school.png"
            alt="School Logo"
            width={55}
            height={55}
            priority
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
          />

          <div className="hidden sm:block">
            <h1 className="text-sm font-bold text-foreground lg:text-base">
              Moria Government
              <br />
              Primary School
            </h1>

            <p className="text-[10px] text-default-500">
              মড়িয়া সরকারি প্রাথমিক বিদ্যালয়
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center lg:flex">
          {navigation.map((item) => {
            const groupActive = isGroupActive(item.children);
            const linkActive = isLinkActive(item.href);

            return (
              <div
                key={item.title}
                className="relative"
                onMouseEnter={() => {
                  if (item.children) setActiveDropdown(item.title);
                }}
                onMouseLeave={() => {
                  if (item.children) setActiveDropdown(null);
                }}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.title ? null : item.title
                        )
                      }
                      aria-expanded={activeDropdown === item.title}
                      className={`flex items-center gap-2 rounded-lg border-r border-default-200 px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-primary/10 hover:text-primary active:scale-95 ${
                        activeDropdown === item.title || groupActive
                          ? "bg-primary/10 text-primary"
                          : "text-foreground"
                      }`}
                    >
                      {item.title}

                      <span
                        className={`text-xs transition-transform duration-200 ${
                          activeDropdown === item.title ? "rotate-180" : ""
                        }`}
                      >
                        ⌄
                      </span>
                    </button>

                    {/* Desktop Dropdown */}
                    <div
                      className={`absolute left-0 top-full z-50 min-w-52 pt-3 transition-all duration-200 ${
                        activeDropdown === item.title
                          ? "visible translate-y-0 opacity-100"
                          : "invisible translate-y-2 opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden rounded-xl border border-default-200 bg-background p-2 shadow-lg">
                        {item.children.map((child) => {
                          const childActive = isLinkActive(child.href);

                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setActiveDropdown(null)}
                              className={`block rounded-lg px-4 py-2.5 text-sm transition-all duration-200 hover:translate-x-1 active:scale-[0.98] ${
                                childActive
                                  ? "bg-primary text-primary-foreground"
                                  : "text-foreground hover:bg-primary hover:text-primary-foreground"
                              }`}
                            >
                              {child.title}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`block rounded-lg border-r border-default-200 px-3 py-2 text-sm font-medium transition-all duration-200 active:scale-95 ${
                      linkActive
                        ? "rounded-full bg-success px-5 text-white hover:bg-success/90"
                        : "text-foreground hover:bg-default-100 hover:text-primary"
                    }`}
                  >
                    {item.title}
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          {isPending ? (
            <div className="h-9 w-20 animate-pulse rounded-lg bg-default-100" />
          ) : user ? (
            <>
              <div className="flex items-center gap-2">
                <UserAvatar />

                <span className="max-w-28 truncate text-sm font-medium text-foreground">
                  {user.name || "User"}
                </span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-lg bg-danger px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-danger/90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-lg bg-success px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-success/90 hover:shadow-md active:scale-95"
            >
              <ArrowUpRightFromSquare className="h-4 w-4" />
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => {
            setMobileMenu(!mobileMenu);
            setActiveDropdown(null);
          }}
          className="rounded-lg p-2 text-foreground transition-all duration-200 hover:bg-default-100 hover:text-primary active:scale-90 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? (
            <CircleXmark className="h-6 w-6" />
          ) : (
            <BarsUnaligned className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <div className="mx-auto mt-2 max-w-7xl rounded-xl border border-default-200 bg-background p-3 shadow-lg lg:hidden">
          {navigation.map((item) => {
            const groupActive = isGroupActive(item.children);
            const linkActive = isLinkActive(item.href);

            return (
              <div key={item.title}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDropdown(
                          activeDropdown === item.title ? null : item.title
                        )
                      }
                      aria-expanded={activeDropdown === item.title}
                      className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-default-100 hover:text-primary active:scale-[0.98] ${
                        activeDropdown === item.title || groupActive
                          ? "bg-primary/10 text-primary"
                          : "text-foreground"
                      }`}
                    >
                      {item.title}

                      <span
                        className={`transition-transform duration-200 ${
                          activeDropdown === item.title ? "rotate-180" : ""
                        }`}
                      >
                        ⌄
                      </span>
                    </button>

                    {/* Mobile Dropdown Items */}
                    {activeDropdown === item.title && (
                      <div className="ml-4 border-l-2 border-primary pl-3">
                        {item.children.map((child) => {
                          const childActive = isLinkActive(child.href);

                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => {
                                setMobileMenu(false);
                                setActiveDropdown(null);
                              }}
                              className={`block rounded-lg px-4 py-2.5 text-sm transition-all duration-200 hover:translate-x-1 active:scale-[0.98] ${
                                childActive
                                  ? "bg-primary/10 font-medium text-primary"
                                  : "text-default-600 hover:bg-primary/10 hover:text-primary"
                              }`}
                            >
                              {child.title}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenu(false)}
                    className={`block rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 hover:bg-primary/10 hover:text-primary active:scale-[0.98] ${
                      linkActive
                        ? "bg-primary/10 text-primary"
                        : "text-foreground"
                    }`}
                  >
                    {item.title}
                  </Link>
                )}
              </div>
            );
          })}

          {/* Mobile Authentication */}
          <div className="mt-3 border-t border-default-200 pt-3">
            {isPending ? (
              <div className="h-10 animate-pulse rounded-lg bg-default-100" />
            ) : user ? (
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <UserAvatar size="h-10 w-10" />

                  <span className="truncate text-sm font-medium text-foreground">
                    {user.name || "User"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="shrink-0 rounded-lg bg-danger px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-danger/90 disabled:opacity-60"
                >
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenu(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-success px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-success/90 active:scale-95"
              >
                <ArrowUpRightFromSquare className="h-4 w-4" />
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default NavbarHeader;