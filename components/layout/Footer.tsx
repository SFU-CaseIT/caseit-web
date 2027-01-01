import Link from "next/link";
import Image from "next/image";
import CaseIT_Logo from "@/public/svgs/caseit/CaseIT_Logo";
import { MenuArrowIcon } from "@/components/layout/Dropdown";
import { textStyles } from "@/components/ui/typography";

const footerGroups = [
  {
    title: "Competition",
    links: [
      { label: "Home", href: "/" },
      { label: "CaseIT 2027", href: "/event" },
      { label: "About CaseIT", href: "/about" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Compete", href: "/compete" },
      { label: "Sponsor", href: "/sponsor" },
      { label: "Join the team", href: "/join" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "/contact" },
      {
        label: "Instagram",
        href: "https://www.instagram.com/caseitsfu/?hl=en",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/caseit-mis-case-competition/posts/?feedView=all",
        external: true,
      },
    ],
  },
  {
    title: "Other",
    links: [
      { label: "About PIVOT", href: "/about/pivot" },
      {
        label: "Privacy Policy",
        href: "https://www.sfu.ca/contact/terms-conditions/privacy.html",
        external: true,
      },
      {
        label: "Land Acknowledgement",
        href: "https://www.sfu.ca/communicators-toolkit/brand/guidelines/writing/editorial-style-guide/language-grammar/territorial-acknowledgements.html",
        external: true,
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-transparent font-dinText py-10 text-white md:py-12">
      <div className="site-container relative z-10">
        {/* One box for the logo row and the columns, so their left edges line up. */}
        <div className="mx-auto w-full sm:w-4/5">
        <div className="mb-12 flex flex-wrap items-center gap-x-5 gap-y-6 md:mb-14 md:gap-x-6">
          <Link aria-label="CaseIT home" className="block w-36 shrink-0" href="/">
            <CaseIT_Logo className="h-auto w-full text-white" />
          </Link>
          <span aria-hidden="true" className="h-10 w-px bg-white/80" />
          <a
            aria-label="Visit the SFU Beedie School of Business website"
            href="https://www.sfu.ca/beedie.html"
            rel="noreferrer"
            target="_blank"
          >
            <Image
              alt="SFU Beedie School of Business"
              className="h-auto w-[13rem] shrink-0 md:w-64"
              height={122}
              src="/imgs/beedie-footer.webp"
              width={545}
            />
          </a>
          <span className="translate-y-3 self-end pb-2 text-sm text-white/80 md:translate-y-2">
            © 2027
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="grid w-full grid-cols-2 gap-x-3 gap-y-9 lg:grid-cols-4 lg:gap-x-6"
        >
          {footerGroups.map((group) => (
            <section className="min-w-0" key={group.title}>
              <h2 className={`mb-3 md:mb-4 ${textStyles["h2"]}`}>
                {group.title}
              </h2>
              <ul className={`flex flex-col items-start gap-2 ${textStyles["body-md"]}`}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        className="nav-dropdown-item group/nav-item flex min-w-0 items-center gap-2 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                        href={link.href}
                        rel="noreferrer"
                        target="_blank"
                      >
                        <span className="min-w-0 [overflow-wrap:anywhere]">{link.label}</span>
                        <MenuArrowIcon />
                      </a>
                    ) : (
                      <Link
                        className="nav-dropdown-item group/nav-item flex min-w-0 items-center gap-2 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                        href={link.href}
                      >
                        <span className="min-w-0 [overflow-wrap:anywhere]">{link.label}</span>
                        <MenuArrowIcon />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
        </div>
      </div>
    </footer>
  );
}
