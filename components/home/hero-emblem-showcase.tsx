'use client';

import Image from 'next/image';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';

const SPRING = { stiffness: 160, damping: 20 };

export function HeroEmblemShowcase() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]), SPRING);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), SPRING);
  const shiftX = useSpring(useTransform(x, [-0.5, 0.5], [-14, 14]), SPRING);
  const shiftY = useSpring(useTransform(y, [-0.5, 0.5], [-14, 14]), SPRING);

  return (
    <motion.div
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left) / box.width - 0.5);
        y.set((event.clientY - box.top) / box.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className="neu rounded-[2.5rem] p-6 sm:p-10 max-w-lg lg:ml-auto"
    >
      <div className="neu-inset relative rounded-[2rem] aspect-square grid place-items-center overflow-hidden">
        <div aria-hidden className="emblem-ring absolute inset-[6%] rounded-full" />
        <motion.div style={{ x: shiftX, y: shiftY }} className="w-[74%] aspect-square">
          <div className="emblem-float neu-forest rounded-full h-full w-full grid place-items-center p-[12%]">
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
        </motion.div>
      </div>
      <p className="pt-6 text-center text-sm font-semibold text-[#2c3324] dark:text-[#fefcf1]">
        Luzon, Visayas and Mindanao
      </p>
    </motion.div>
  );
}
