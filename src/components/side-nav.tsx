"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function SideNav() {
  const pathname = usePathname() || "/"

  const items = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/education", label: "Education" },
    { href: "/hobbies", label: "Hobbies" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <nav aria-label="Main" className="flex h-full w-full flex-col items-center py-6">
      <div className="mb-6 flex items-center justify-center px-2">
        <span className="hidden md:inline-block text-lg font-semibold">TechNest.dev</span>
        <span className="md:hidden text-lg font-semibold">TN</span>
      </div>

      <ul className="flex flex-col gap-2 w-full">
        {items.map((item) => {
          const active = pathname === item.href
          return (
            <li key={item.href} className="w-full">
              <Link
                href={item.href}
                className={`block w-full text-center md:text-left px-3 py-2 md:px-4 md:py-3 transition-colors rounded-md mx-2 md:mx-4 text-sm md:text-base ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>

    </nav>
  )
}
