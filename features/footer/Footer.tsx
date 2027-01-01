import Image from "next/image";
import Link from "next/link";
import logo from "@/public/image/logo/Logo-.refigh 2.png";
import { links } from "@/features/Navbar/menuLink";

const socials = [
  {
    label: "اینستاگرام",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "واتساپ",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
        <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
      </svg>
    ),
  },
  {
    label: "تلگرام",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M22 2L11 13" />
        <path d="M22 2l-7 20-4-9-9-4 20-7z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-12 overflow-hidden bg-primary text-white">
      {/* Decorative ornament */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="pointer-events-none absolute -left-10 top-1/2 hidden h-64 w-36 -translate-y-1/2 text-secondary/70 md:block"
      >
        <circle cx="0" cy="100" r="22" />
        <circle cx="0" cy="100" r="10" />
        <path d="M0 60 C35 60 55 80 55 100 C55 120 35 140 0 140" />
        <path d="M0 78 C20 78 35 88 35 100 C35 112 20 122 0 122" />
        <path d="M0 35 C50 35 85 65 85 100 C85 135 50 165 0 165" />
        <path d="M85 100 C95 92 105 90 120 92" />
        <path d="M55 100 C62 96 68 95 76 96" />
      </svg>

      <div className="relative z-10 w-11/12 mx-auto py-10 md:py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          {/* Story */}
          <div className="max-w-md">
            <h3 className="mb-4 text-lg font-bold">داستان کافه رفیق</h3>
            <p className="text-sm leading-7 text-white/85">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است ...{" "}
              <Link
                href="/about"
                className="text-secondary transition-opacity hover:opacity-80"
              >
                بیشتر
              </Link>
            </p>
          </div>

          {/* Nav links */}
          {/* <ul className="flex flex-col lg:items-center lg:flex-row gap-3 lg:gap-5 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-secondary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul> */}

          {/* Logo & socials */}
          <div className="flex flex-col items-center gap-6">
            <Image src={logo} width={146} height={50} alt="کافه رفیق" />
            <div className="flex items-center gap-4 text-secondary" dir="ltr">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="transition-opacity hover:opacity-80"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/25 pt-5 text-center text-xs md:text-sm">
          کلیه حقوق این وب سایت متعلق به «کافه رفیق» می‌باشد.
        </div>
      </div>
    </footer>
  );
}
