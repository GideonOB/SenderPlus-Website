import { GhanaLandscape } from "@/components/sections/ghana-landscape";
import Link from "next/link";
import { CoverageForm } from "@/components/sections/launch-modal";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { coverageRoadmap } from "@/content/coverage";

export const metadata: Metadata = {
  title: "Ghana delivery coverage and expansion plans",
  description: "Explore Sender+’s planned 2027 launch in Greater Accra, future expansion to Ashanti and vision for all 16 regions. Request coverage in your town.",
};

export default function CoveragePage() {
  return <>
    <section className="ghana-studio py-10 text-white lg:py-14">
      <Container className="grid items-center gap-x-8 gap-y-4 md:grid-cols-[.9fr_1.1fr]">
        <div className="max-md:contents">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-sender-blue">Our nationwide vision</p>
            <h1 className="mt-5 text-[clamp(3rem,7vw,6.75rem)] font-bold leading-[.94] tracking-[-.06em]">A more connected <span className="text-sender-blue">Ghana.</span></h1>
          </div>
          <div className="max-md:order-last">
            <p className="max-w-lg text-lg leading-8 text-white/85 md:mt-7">Our ambition is to grow region by region, bringing reliable package delivery within reach of homes, campuses, businesses and communities across all 16 regions of Ghana.</p>
            <p className="mt-5 font-bold">Let’s bridge Ghana one package at a time.</p>
            <a href="#regions" className="mt-8 inline-flex items-center gap-3 font-bold hover:underline">
              <span aria-hidden className="grid size-10 place-items-center rounded-full bg-sender-red text-xl">↓</span>
              Explore our launch plans
            </a>
          </div>
        </div>
        <GhanaLandscape />
      </Container>
    </section>
    <Section id="regions" className="scroll-mt-20 bg-white">
      <Container>
        <h2 className="text-5xl font-bold leading-none tracking-[-.05em] lg:text-7xl">Where we’re starting.</h2>
        <p className="mt-5 max-w-2xl text-lg leading-8">Our nationwide vision begins with a regional approach, establishing reliable delivery services one region at a time.</p>
        <a href="#demand" className="mt-5 inline-block font-bold underline underline-offset-4">Request coverage in your town ↓</a>
        <p className="mt-10 text-sm text-charcoal">Map colours distinguish administrative areas and do not indicate service availability.</p>
        {coverageRoadmap.map(item =>
          <article key={item.region} className="mt-6 grid items-start gap-8 border-t border-ink/20 pt-10 lg:grid-cols-[1fr_2.3fr]">
            <div className="lg:sticky lg:top-32">
              <p className="flex items-center gap-3 text-sm font-bold">
                <span aria-hidden className={`size-3 ${item.color}`} />
                {item.label}{item.timing && ` — ${item.timing}`}
              </p>
              <h3 className="mt-5 text-5xl font-bold tracking-[-.055em] xl:text-6xl">{item.region}</h3>
              <p className="my-5 max-w-md text-lg leading-8">{item.description}</p>
              <a href={item.map} target="_blank" rel="noopener" className="editorial-link font-bold underline underline-offset-4">
                View detailed map<span className="sr-only"> of {item.region} (opens in a new tab)</span>
              </a>
            </div>
            <Image src={item.map} alt={item.alt} width={1020} height={item.height} className="w-full" />
          </article>)}
        <p className="mt-8 text-sm text-charcoal">Boundaries adapted from <a className="underline" href="https://github.com/PeterMwinlaaru/ghana-night-lights">Ghana Statistical Service, Data Science Unit</a> · 2021 census geography.</p>
      </Container>
    </Section>
    <Section id="demand" className="scroll-mt-20">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="max-w-xl text-5xl font-bold leading-none tracking-[-.05em] lg:text-7xl">Where should Sender+ go next?</h2>
          <p className="my-6 max-w-md text-lg leading-8">Tell us where you’d like to send or receive packages. Your answers will help us decide where to expand next.</p>
          <Link className="editorial-link font-bold" href="/help">Questions about planned coverage?</Link>
        </div>
        <CoverageForm />
      </Container>
    </Section>
  </>;
}
