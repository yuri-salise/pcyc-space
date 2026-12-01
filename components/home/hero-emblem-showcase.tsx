import Image from 'next/image';

export function HeroEmblemShowcase() {
  return (
    <div className="neu rounded-[2.5rem] p-6 sm:p-10 max-w-lg lg:ml-auto">
      <div className="neu-inset rounded-[2rem] aspect-square grid place-items-center">
        <div className="neu-forest rounded-full w-[74%] aspect-square grid place-items-center p-[12%]">
          <div className="relative h-full w-full">
            <Image
              src="/images/logo/pcyc-transparent-logo.png"
              alt="PCYC emblem"
              fill
              sizes="(min-width: 1024px) 300px, 60vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
      <p className="pt-6 text-center text-sm font-semibold text-[#2c3324] dark:text-[#fefcf1]">
        Luzon, Visayas and Mindanao
      </p>
    </div>
  );
}
