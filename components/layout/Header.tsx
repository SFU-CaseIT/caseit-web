"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CaseIT_Logo from "@/public/svgs/caseit/CaseIT_Logo";
import Dropdown, { MenuArrowIcon } from "@/components/layout/Dropdown";

const competitionLinks = [
  { label: "About CaseIT", href: "/about" },
  { label: "CaseIT 2027", href: "/event" },
];

const getInvolvedLinks = [
  { label: "Compete", href: "/compete" },
  { label: "Sponsor", href: "/sponsor" },
  { label: "Join the team", href: "/join" },
];

const pivotLinks = [
  { label: "About PIVOT", href: "/about/pivot" },
  { label: "PIVOT Site", href: "https://pivot.caseit.org/", external: true },
];

function gradientIsLight(
  gradient: HTMLElement,
  wrapperBottom: number,
  center: number,
  pivot: boolean,
) {
  const bounds = gradient.getBoundingClientRect();
  const style = getComputedStyle(gradient);
  const size = style.backgroundSize.split(" ")[1];
  const imageHeight = size.endsWith("%") ? bounds.height * parseFloat(size) / 100 : parseFloat(size);
  const position = style.backgroundPositionY;
  const offset = position.endsWith("%")
    ? parseFloat(position) / 100 * (imageHeight - bounds.height)
    : -parseFloat(position);
  const stop = Math.max(0, Math.min(1, (center - bounds.top + offset) / imageHeight));
  const accent = pivot ? [4, 73, 176] : [190, 59, 53];
  const rose = [216, 199, 199];
  const mix = stop <= 0.375 ? stop / 0.375 : Math.min(1, (stop - 0.375) / 0.4);
  const opacity = Math.min(1, Math.max(0, (wrapperBottom - center) / (window.innerHeight / 2))) *
    (stop <= 0.775 ? 1 : (1 - stop) / 0.225);
  const channels = accent.map((value, index) => {
    const color = stop <= 0.375 ? value * mix : value + (rose[index] - value) * mix;
    const channel = (color * opacity + 255 * (1 - opacity)) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722 >= 0.179;
}

export default function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const [hidden, setHidden] = useState(false);
  const [lightBackground, setLightBackground] = useState(false);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frame = 0;

    const updateTheme = () => {
      frame = 0;
      const center = (headerRef.current?.offsetHeight ?? 0) / 2;
      const footer = document.querySelector("footer");
      if (footer) {
        const top = parseFloat(getComputedStyle(footer, "::before").top);
        const bounds = footer.getBoundingClientRect();
        const progress = (center - bounds.top - top) / (bounds.height - top);
        if (progress >= 0.54) {
          setLightBackground(false);
          return;
        }
      }

      const zones = Array.from(document.querySelectorAll<HTMLElement>("[data-header-theme]"));
      const zone = zones
        .filter((element) => {
          const bounds = element.getBoundingClientRect();
          return bounds.top <= center && bounds.bottom > center;
        })
        .sort((a, b) => a.getBoundingClientRect().height - b.getBoundingClientRect().height)[0];
      if (zone && getComputedStyle(zone).backgroundColor !== "rgba(0, 0, 0, 0)") {
        setLightBackground(zone.dataset.headerTheme === "light");
        return;
      }

      const gradient = document.querySelector<HTMLElement>(
        "[data-landing-gradient] > div, [data-sticky-gradient] .sticky",
      );
      if (gradient) {
        const bounds = gradient.getBoundingClientRect();
        const wrapper = gradient.closest("[data-landing-gradient], [data-sticky-gradient]");
        const wrapperBounds = wrapper?.getBoundingClientRect();
        if (bounds.top <= center && bounds.bottom > center && wrapperBounds && wrapperBounds.top <= center && wrapperBounds.bottom > center) {
          setLightBackground(gradientIsLight(gradient, wrapperBounds.bottom, center, pathname === "/about/pivot"));
          return;
        }
      }

      if (zone) {
        setLightBackground(zone.dataset.headerTheme === "light");
        return;
      }

      const backgroundHeight = parseFloat(getComputedStyle(document.body).backgroundSize.split(" ")[1]);
      setLightBackground(
        getComputedStyle(document.body).backgroundImage === "none" ||
          !Number.isFinite(backgroundHeight) ||
          (window.scrollY + center) / backgroundHeight >= 0.4,
      );
    };

    const updateHeader = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY <= 8) {
        setHidden(false);
        lastY = currentY;
      } else if (Math.abs(currentY - lastY) >= 8) {
        const scrollingDown = currentY > lastY;
        setHidden(scrollingDown);
        if (scrollingDown && !headerRef.current?.querySelector(":focus-visible")) {
          mobileMenuRef.current?.removeAttribute("open");
        }
        lastY = currentY;
      }
      if (!frame) frame = requestAnimationFrame(updateTheme);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    function closeMobileMenu(event: PointerEvent) {
      const target = event.target;
      if (target instanceof Node && !mobileMenuRef.current?.contains(target)) {
        mobileMenuRef.current?.removeAttribute("open");
      }
    }
    document.addEventListener("pointerdown", closeMobileMenu);
    return () => document.removeEventListener("pointerdown", closeMobileMenu);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-20 w-full bg-transparent motion-safe:transition-[translate,color,text-shadow] motion-safe:duration-300 motion-safe:ease-out has-[:focus-visible]:translate-y-0 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${lightBackground ? "text-black" : "text-white"}`}
      style={{ textShadow: lightBackground ? "0 1px 2px white" : "0 1px 2px black" }}
    >
      <nav
        aria-label="Main navigation"
        className="site-container flex min-h-20 items-center justify-between gap-8 md:min-h-24"
      >
        <Link
          aria-label="CaseIT home"
          className="block w-28 shrink-0 md:w-32"
          href="/"
        >
          <CaseIT_Logo className="h-auto w-full" />
        </Link>

        <div className="hidden items-center gap-8 text-xl font-normal leading-none tracking-[0em] lg:flex lg:pr-6 xl:gap-12">
          <Dropdown label="Competition" links={competitionLinks} />
          <Dropdown label="Get Involved" links={getInvolvedLinks} />
          <Link
            className="nav-dropdown-item group/nav-item relative flex items-center gap-2 py-2 transition-opacity hover:opacity-70 [&>svg]:absolute [&>svg]:left-full [&>svg]:ml-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            href="/contact"
          >
            Contact
            <MenuArrowIcon />
          </Link>
          <Dropdown label="PIVOT" links={pivotLinks} />
        </div>

        <details ref={mobileMenuRef} className="group relative lg:hidden">
          <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Open navigation menu</span>
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.6"
              />
            </svg>
          </summary>
          <div className="absolute right-0 top-full z-10 mt-4 w-[min(20rem,90vw)] p-6 text-xl font-normal leading-none tracking-[0em]">
            <div className="flex flex-col gap-3">
              <Dropdown label="Competition" links={competitionLinks} />
              <Dropdown label="Get Involved" links={getInvolvedLinks} />
              <Link
                className="nav-dropdown-item group/nav-item flex items-center gap-2 py-2"
                href="/contact"
              >
                Contact
                <MenuArrowIcon />
              </Link>
              <Dropdown label="PIVOT" links={pivotLinks} />
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
