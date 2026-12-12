import Link from "next/link";
import { CoverageForm } from "@/components/sections/launch-modal";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { coverageRoadmap } from "@/content/coverage";
export const metadata: Metadata = {
  title: "Coverage and Expansion",
  description: "Explore Sender+ plans for same-region package delivery, beginning with Greater Accra, and the roadmap for progressive expansion across Ghana.",
};

export default function CoveragePage() {
  return <>
    <section className="bg-white py-14">
      <Container className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-sender-red">Planned coverage</p>
          <h1 className="mt-5 text-5xl font-bold leading-[.95] tracking-[-.055em] lg:text-8xl">Starting in<br />Greater Accra.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8">We plan to launch in 2027 with pickups and deliveries within Greater Accra. Ashanti is next on our roadmap.</p>
          <ol className="my-8 max-w-xl border-t border-ink/20">{coverageRoadmap.map(item =>
            <li key={item.region} className="flex flex-wrap items-center gap-3 border-b border-ink/20 py-5">
              <span aria-hidden className={`size-4 ${item.color}`} />
              <strong className="mr-auto text-2xl tracking-tight">{item.region}</strong>
              <span className="text-sm font-semibold">{item.label} {item.timing}</span>
            </li>)}</ol>
          <a href="#demand" className="font-bold underline underline-offset-4">Request coverage in your town ↓</a>
        </div>
        <Image src="/maps/ghana-regions-senderplus.svg" alt="Ghana with Greater Accra in blue and Ashanti in red" width={1000} height={1454} className="mx-auto w-full max-w-[25rem]" priority />
      </Container>
    </section>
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
    <Section className="bg-ink text-white">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-sender-blue">Our nationwide vision</p>
          <h2 className="mt-5 text-6xl font-bold leading-[.95] tracking-[-.055em] lg:text-8xl">A more connected Ghana.</h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-white/80">Our ambition is to grow region by region until a reliable pickup is within reach of homes, campuses and shops across Ghana.</p>
        </div>
        <div id="ghana-landscape" className="border-l-4 border-sender-blue pl-8 text-4xl font-bold tracking-tight text-sender-blue">Our goal is to reach all 16 regions.</div>
      </Container>
    </Section>
  </>;
}
