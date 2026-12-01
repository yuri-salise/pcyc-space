import React from 'react';
import { ProductGrid } from '@/components/domain/merch/product-grid';
import { FundraisingImpactCalculator } from '@/components/merch/fundraising-impact-calculator';
import { MerchStepGuide } from '@/components/merch/merch-step-guide';
import { getCachedAvailableProducts, getCachedPaymentSettings } from '@/lib/db/queries/cached';
import { QrCode, Sparkle, WarningCircle, Clock, ShoppingBag, ShieldCheck, Heart } from '@phosphor-icons/react/dist/ssr';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { InteractiveCard } from '@/components/ui/interactive-card';
import { PageHero } from '@/components/layout/page-hero';

export const metadata = {
  title: 'PCYC Merchandise & Apparel',
  description:
    'Wear the message of hope and support our annual youth camps. 100% of proceeds go directly towards subsidizing fellowship events and youth ministry.',
};

export default async function MerchPage() {
  const [products, paymentSettings] = await Promise.all([
    getCachedAvailableProducts(),
    getCachedPaymentSettings()
  ]);

  return (
    <div className="flex flex-col w-full overflow-hidden">


      <PageHero
        eyebrow="PCYC youth mission fundraising store"
        title="Wear the"
        accent="Message."
        description="100% of merchandise proceeds go directly towards subsidizing youth camps, inter-island travel fares for provincial delegates, and study materials."
        aside={
          <div className="neu rounded-[2.5rem] p-8 max-w-md lg:ml-auto space-y-5">
            <div className="neu-inset h-16 w-16 rounded-2xl grid place-items-center text-gold-ink">
              <QrCode weight="duotone" className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <h2 className="font-serif font-bold text-2xl text-[#2c3324] dark:text-[#fefcf1]">How payment works</h2>
              <p className="text-[#4d5542] dark:text-[#b5bcab] leading-relaxed">
                Pay directly through {paymentSettings.platform}, then upload a screenshot of your receipt. A volunteer checks it and prepares your order.
              </p>
            </div>
            <dl className="text-sm space-y-1 text-[#2c3324] dark:text-[#fefcf1]">
              <div className="flex justify-between gap-4">
                <dt>Account name</dt>
                <dd className="font-semibold text-right">{paymentSettings.accountName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Account number</dt>
                <dd className="font-semibold text-right tabular-nums">{paymentSettings.accountNumber}</dd>
              </div>
            </dl>
          </div>
        }
      />

      {/* Interactive Fundraising Impact Calculator Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <FundraisingImpactCalculator />
          </ScrollReveal>
        </div>
      </section>

      {/* Product Grid Section */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9a6423] dark:text-[#f0be7c] px-3 py-1 rounded-full bg-[#e0a861]/15 border border-[#e0a861]/30">
              Official Collection
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#2c3324] dark:text-[#fefcf1]">
              Apparel & Study Essentials
            </h2>
            <p className="text-sm sm:text-base text-[#565d4b] dark:text-[#a3ab98] max-w-xl">
              Quality shirts, tote bags, hoodies, and scripture accessories designed for fellowship and daily life.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <ProductGrid
              products={products}
              emptyTitle="Merch Catalog Updating"
              emptyDescription="We're currently designing the next batch of apparel and study accessories. Please check back later!"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* How Ordering Works (Step-by-step Guide) */}
      <section className="py-28 bg-[#f8f4e3] dark:bg-[#1b2117] border-t border-[#e6dfcb] dark:border-[#323d2b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MerchStepGuide paymentSettings={paymentSettings} />
        </div>
      </section>
    </div>
  );
}
