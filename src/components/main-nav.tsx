"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ticket, House, MessageSquare, User } from "lucide-react";
import { NAV_TEXT } from "@/content/mk/nav";

const ITEMS = [
  { href: "/bookings", label: NAV_TEXT.bookings, Icon: Ticket },
  { href: "/", label: NAV_TEXT.home, Icon: House },
  { href: "/messages", label: NAV_TEXT.messages, Icon: MessageSquare },
  { href: "/profile", label: NAV_TEXT.profile, Icon: User },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label={NAV_TEXT.mainNavLabel}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white pb-[env(safe-area-inset-bottom)] md:sticky md:top-0 md:bottom-auto md:border-t-0 md:border-b"
    >
      <div className="mx-auto flex max-w-5xl items-center md:px-4">
        <span className="hidden text-lg font-bold text-orange-600 md:block">
          {NAV_TEXT.brand}
        </span>

        <ul className="grid flex-1 grid-cols-4 md:flex md:justify-end md:gap-2">
          {ITEMS.map(({ href, label, Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center gap-1 px-2 py-2 text-xs font-medium transition md:flex-row md:gap-2 md:rounded-lg md:px-4 md:py-3 md:text-sm ${
                    active
                      ? "text-orange-600"
                      : "text-gray-500 md:hover:bg-gray-100 md:hover:text-gray-900"
                  }`}
                >
                  <Icon className="h-6 w-6 md:h-5 md:w-5" aria-hidden="true" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
