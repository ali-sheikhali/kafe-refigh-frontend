import Link from "next/link";
import { links } from "./menuLink";

type SideBarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function SideBar({ isOpen, onClose }: SideBarProps) {
  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed top-0 right-0 w-full h-dvh bg-secondary text-third z-50 transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
      }`}
    >
      <div className="text-primary flex flex-col w-8/12 mx-auto pt-5">
        <div className="py-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن منو"
            className="text-2xl font-bold text-primary"
          >
            ✕
          </button>
        </div>

        <ul className="w-11/12 mx-auto flex flex-col items-center gap-6 pt-4 text-lg font-bold">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={onClose}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
