"use client";
import Link from "next/link";
import { Poppins } from "next/font/google";
import gsap from "gsap";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600", "700"] });

// Moved outside the component so it isn't re-created on every render
const items = [
  { href: "/", label: "Home" },
  { href: "#aboutme", label: "About Me" },
  { href: "#project", label: "Project" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const liRefs = useRef<HTMLLIElement[]>([]);
  const navbar = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  // Close with Escape key
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Lock page scroll while menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Auto-close when the screen becomes desktop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Reusable link for desktop + mobile
  const renderLink = (
    item: { href: string; label: string },
    className: string
  ) =>
    item.href.startsWith("/") ? (
      <Link
        href={item.href}
        className={className}
        onClick={() => setOpen(false)}
      >
        /{item.label}
      </Link>
    ) : (
      <a
        href={item.href}
        className={className}
        onClick={() => setOpen(false)}
      >
        /{item.label}
      </a>
    );

  return (
    <header
      className={`
        sticky
        top-0
        z-50
        w-full
        border-b
        border-zinc-800
        bg-black/80
        backdrop-blur-xl
        text-white
        ${poppins.className}
      `}
    >
      <div className="max-w-8xl mx-auto flex items-center justify-between px-6 py-4 md:py-5">
        {/* LOGO */}
        <div
          className="
            border
            border-yellow-400/40
            px-4
            py-3
            md:px-6
            md:py-4
            rounded-xl
            bg-zinc-900/60
            hover:border-yellow-400
            transition-all
            duration-300
            cursor-pointer
          "
        >
          <h2 className="text-[18px] md:text-[20px] font-semibold tracking-wide">
            <span className="text-white">AIN_MALLA</span>
            <span className="text-yellow-400 font-share-tech">.exe</span>
          </h2>
        </div>

        {/* DESKTOP NAVBAR */}
        <nav
          ref={navbar}
          className="
            hidden
            md:block
            border
            border-zinc-800
            rounded-2xl
            bg-zinc-900/40
            backdrop-blur-lg
          "
        >
          <ul className="flex items-center gap-10 px-8 py-5">
            {items.map((item, i) => (
              <li
                key={item.label}
                ref={(el) => {
                  if (el) liRefs.current[i] = el;
                }}
                className="relative group"
              >
                {renderLink(
                  item,
                  "text-[17px] text-zinc-300 font-share-tech font-medium transition-all duration-300 hover:text-yellow-400"
                )}

                {/* underline effect */}
                <span
                  className="
                    absolute
                    left-0
                    -bottom-2
                    h-[2px]
                    w-0
                    bg-yellow-400
                    transition-all
                    duration-300
                    group-hover:w-full
                  "
                />
              </li>
            ))}
          </ul>
        </nav>

        {/* MOBILE MENU BUTTON (hamburger -> X) */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="
            md:hidden
            relative
            h-12
            w-12
            flex
            items-center
            justify-center
            border
            border-zinc-800
            rounded-xl
            bg-zinc-900/60
            hover:border-yellow-400
            transition-all
            duration-300
          "
        >
          <span
            className={`absolute h-[2px] w-6 transition-all duration-300 ${
              open ? "rotate-45 bg-yellow-400" : "-translate-y-2 bg-zinc-300"
            }`}
          />
          <span
            className={`absolute h-[2px] w-6 bg-zinc-300 transition-all duration-300 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-[2px] w-6 transition-all duration-300 ${
              open ? "-rotate-45 bg-yellow-400" : "translate-y-2 bg-zinc-300"
            }`}
          />
        </button>
      </div>

      {/* MOBILE DROPDOWN PANEL */}
      <div
        id="mobile-menu"
        className={`
          md:hidden
          absolute
          left-0
          right-0
          top-full
          border-b
          border-zinc-800
          bg-black/95
          backdrop-blur-xl
          transition-all
          duration-300
          ${
            open
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          }
        `}
      >
        <ul className="flex flex-col px-6 py-2">
          {items.map((item) => (
            <li
              key={item.label}
              className="border-b border-zinc-800 last:border-0"
            >
              {renderLink(
                item,
                "block py-4 text-[18px] text-zinc-300 font-share-tech font-medium transition-colors duration-300 hover:text-yellow-400"
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}