"use client";

import { useState } from "react";
import Link from "next/link";
import { GoogleButton, type Role } from "@/components/google-button";
import { AUTH_TEXT } from "@/content/mk/auth";

const TABS: { role: Role; label: string }[] = [
  { role: "customer", label: AUTH_TEXT.tabCustomer },
  { role: "handyman", label: AUTH_TEXT.tabHandyman },
];

export function RegisterCard() {
  const [role, setRole] = useState<Role>("customer");

  return (
    <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-sm md:p-8">
      <h1 className="text-center text-2xl font-bold text-gray-900">
        {role === "customer"
          ? AUTH_TEXT.registerTitleCustomer
          : AUTH_TEXT.registerTitleHandyman}
      </h1>

      <div
        role="tablist"
        className="mt-6 grid grid-cols-2 border-b border-gray-200"
      >
        {TABS.map((tab) => {
          const active = tab.role === role;
          return (
            <button
              key={tab.role}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setRole(tab.role)}
              className={`-mb-px border-b-2 px-2 pb-3 text-center text-base transition ${
                active
                  ? "border-orange-500 font-semibold text-gray-900"
                  : "border-transparent text-gray-400 md:hover:text-gray-600"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-base text-gray-600">
        {role === "customer" ? AUTH_TEXT.hintCustomer : AUTH_TEXT.hintHandyman}
      </p>

      <div className="mt-6">
        <GoogleButton role={role} />
      </div>

      <p className="mt-6 text-center text-sm text-gray-600">
        {AUTH_TEXT.haveAccount}{" "}
        <Link href="/login" className="font-medium text-orange-600">
          {AUTH_TEXT.loginLink}
        </Link>
      </p>
    </div>
  );
}
