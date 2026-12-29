'use client'

import useIsMobile from "@/hooks/useIsMobile"
import MobileMenu from "./MobileMenu"
import WideScreenMenu from "./WideScreenMenu"

export default function CheckScreen(){
    const isMobile = useIsMobile()
    return(
        <div>
            {isMobile ? <MobileMenu /> : <WideScreenMenu /> }
        </div>
    )
}