import Link from "next/link";
import { links } from "./menuLink";
import logoIcon from "@/public/image/logo/Logo-.refigh 2.png";
import Image from "next/image";
import cartIcon from "@/public/image/icons/bag-2.svg";

export default function WideScreenMenu() {
  return (
    <div className="flex items-center justify-between">
      <Link href="/">
        <Image src={logoIcon} width={156} height={40} alt="logoIcon" />
      </Link>

      <ul className="relative flex items-center gap-4 lg:gap-8 text-white">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="relative inline-block font-semibold text-[16px] py-1 hover:text-secondary after:absolute after:bottom-0 after:right-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
        <Link href="/cart">
          <Image src={cartIcon} width={28} height={28} alt="cartIcon" />
        </Link>
    </div>
  );
}
