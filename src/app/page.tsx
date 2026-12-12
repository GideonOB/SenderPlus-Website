import { LaunchButton } from "@/components/sections/launch-modal";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getAppUrl } from "@/lib/app-links";

const steps = [
  ["Book your delivery.", "M5 4h14v18H5z M9 2h6v4H9z M9 11h6 M9 16h4"],
  ["We pick up your package.", "M2 7l10-5 10 5v10l-10 5-10-5z M2 7l10 5 10-5 M12 12v10 M7 4.5l10 5"],
  ["Track its journey.", "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"],
  ["Receive confirmation of delivery.", "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M7 12l3 3 7-7"],
];

export const metadata: Metadata = {
  title: "Send Anywhere in Your Region",
  description: "Sender+ is a Ghanaian package delivery company built for students, businesses, and everyday senders.",
};

export default function Home() {
  return <>
    <section className="relative bg-ink text-white">
      <div className="relative aspect-[3/2] lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[49%]">
        <Image src="/images/hero-package.jpg" alt="A Sender+ courier holding a parcel beside a branded van" width={1536} height={1024} priority sizes="(min-width:1024px) 49vw, 100vw" className="h-full w-full object-cover object-[24%_center]" />
      </div>
      <Container>
        <div className="py-9 sm:py-14 lg:w-1/2 lg:py-12 xl:py-16 lg:pr-8">
          <p className="text-xs font-bold uppercase tracking-[.15em] text-sender-blue">Planned launch · Greater Accra · 2027</p>
          <h1 className="mt-6 text-[clamp(2.7rem,11.8vw,5.75rem)] font-bold leading-[.96] tracking-[-.06em] lg:text-[min(6.25vw,5.75rem)]">Your package.<br /><span className="text-sender-blue">Anywhere in<br />your region.</span><br />Delivered<span className="text-sender-blue">.</span></h1>
          <p className="mt-6 max-w-md leading-7 text-white/80 sm:text-lg">Sender+ is building a simpler, more reliable way for individuals, students and businesses to send and receive packages across Ghana.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={getAppUrl("send")} className="bg-sender-blue! px-3! text-ink! hover:bg-white! sm:px-6!">Send a Package</Button>
            <Button href={getAppUrl("track")} variant="secondary" className="border-white/50! px-3! text-white! hover:text-ink! sm:px-6!">Track a Package</Button>
          </div>
          <LaunchButton />
        </div>
      </Container>
    </section>
    <Section>
      <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-20">
        <Image src="/images/residential-handoff.webp" alt="A Sender+ courier handing a parcel to a woman at her front gate" width={1440} height={810} sizes="(min-width:1440px) 632px, (min-width:1024px) calc(50vw - 88px), (min-width:768px) calc(50vw - 52px), (min-width:640px) calc(100vw - 64px), calc(100vw - 40px)" className="h-auto w-full" />
        <div>
          <p className="text-xs font-bold uppercase tracking-[.18em] text-sender-red">What is Sender+?</p>
          <h2 className="mt-4 text-5xl font-bold leading-none tracking-[-.05em] lg:text-6xl">From your door to theirs.</h2>
          <p className="mt-6 max-w-lg text-lg leading-8 text-charcoal">Sender+ is a delivery platform for trips within the same region. You’ll be able to arrange pickup, follow your parcel and know when it arrives.</p>
          <p className="mt-5 max-w-lg leading-7">For <Link className="font-bold underline underline-offset-4" href="/students">students</Link> receiving essentials on campus, <Link className="font-bold underline underline-offset-4" href="/business">businesses</Link> sending orders and everyday senders getting a gift to a friend.</p>
        </div>
      </Container>
    </Section>
    <Section className="bg-sender-blue">
      <Container>
        <h2 className="text-5xl font-bold tracking-[-.05em] sm:text-7xl">How it works</h2>
        <ol className="my-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([step, icon], i) =>
            <li key={step} className="border-t border-ink/45 pt-4">
              <div className="flex items-center justify-between text-sm font-bold">
                0{i+1}
                <svg aria-hidden="true" className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d={icon} /></svg>
              </div>
              <h3 className="mt-4 max-w-xs text-2xl font-bold leading-tight tracking-tight sm:mt-10">{step}</h3>
            </li>)}
        </ol>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4 text-sm font-bold">
          <Button href={getAppUrl("send")}>Send a Package</Button>
          <Link href={getAppUrl("track")} className="editorial-link">Track a Package</Link>
          <Link href="/coverage" className="editorial-link">See planned coverage</Link>
          <Link href="/help" className="editorial-link">Questions about sending?</Link>
        </div>
      </Container>
    </Section>
  </>;
}
