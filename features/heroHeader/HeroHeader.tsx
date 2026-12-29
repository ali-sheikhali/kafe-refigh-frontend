import Image from "next/image";
import heroHeaderImage from "@/public/image/hero-header.png";
import frontLayout from "@/public/image/back-refigh.png"

export default function HeroHeader() {
  return (
    <section className="relative w-full h-64 md:h-143.75">
      <Image
        src={heroHeaderImage}
        alt="کافه رفیق"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
    <div className="cursor-pointer absolute bottom-0 left-4 sm:left-16 md:left-29 xl:left-40">

        <Image
          src={frontLayout}
          width={147}
          height={228}
          alt=""
          className="w-36.75 h-57 md:w-84 md:h-130.25"
        />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-1 px-4 text-center">
            <h1 className="font-bold text-xl md:text-4xl text-secondary mb-6 md:mb-16">کافه رفیق</h1>
            <p className="text-white text-[10px] md:text-2xl mb-8 md:mb-20">یک لقمه هم‌سفره رفیق باش</p>
            <p className="text-white text-[7px] md:text-[16px] ">کافه رفیق، جایی برای آدم‌های خوب، صحبت های شیرین و لحظه ‌های خاص</p>
        </div>
    </div>
    </section>
  );
}
