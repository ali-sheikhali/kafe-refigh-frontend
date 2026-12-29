"use client";

import useIsMobile from "@/hooks/useIsMobile";
import MobileMenu from "./MobileMenu";
import WideScreenMenu from "./WideScreenMenu";

export default function CheckScreen() {
  const isMobile = useIsMobile();

  return (
    <div
      className={`w-full h-full flex items-center ${
        isMobile ? "bg-secondary" : "bg-primary"
      }`}
    >

      <div className="w-11/12 mx-auto">
        {isMobile ? <MobileMenu /> : <WideScreenMenu />}
      </div>
    </div>
  );
}
