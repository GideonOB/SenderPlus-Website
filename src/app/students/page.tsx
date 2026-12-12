import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { getAppUrl } from "@/lib/app-links";

export const metadata: Metadata = {
  title: "For Students",
  description: "Discover Sender+ for students moving packages, bags, and belongings within their region.",
};

export default function StudentsPage() {
  return <>
    <section className="bg-ink py-10 text-white lg:py-16">
      <Container className="grid items-center gap-8 md:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-sender-blue">Sender+ for Students</p>
          <h1 className="mt-5 text-balance font-display text-5xl font-bold leading-[1.02] tracking-[-0.055em] sm:text-6xl md:text-[min(5.45vw,5rem)]">Campus life is <span className="text-sender-red">busy</span> enough.<br /><span className="text-sender-blue">Getting your package shouldn’t&nbsp;be.</span></h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/72">Sender+ is being built to make moving packages and belongings between pickup points, home, and campus more convenient.</p>
        </div>
        <Image
          src="/images/campus-handoff.png"
          alt="A Sender+ courier handing a parcel to a student on campus"
          width={1086}
          height={1448}
          priority
          sizes="(min-width:1440px) 545px, (min-width:1024px) calc(43vw - 68px), (min-width:768px) calc(43vw - 41px), (min-width:520px) 480px, calc(100vw - 40px)"
          className="h-auto w-full max-w-[30rem] justify-self-center md:max-w-none"
        />
      </Container>
    </section>

    <Section aria-labelledby="legon-story-title" className="bg-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <header>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-sender-red">The student problem</p>
            <h2 id="legon-story-title" className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-[-0.05em] sm:text-6xl">Something can be in your city and still feel far away.</h2>
          </header>
          <div className="max-w-2xl text-lg leading-8 text-charcoal lg:pt-8">
            <p>For a University of Ghana student at Legon, collecting a package from Circle or another pickup point away from campus is not only a time problem. It can mean crossing the city, finding the pickup point, and carrying everything back to campus.</p>
            <p className="mt-6">A round trip can easily cost around GHS 130 or more, especially when carrying foodstuffs or other bulky items makes an Uber or similar ride necessary. Public transport may be inconvenient or impractical when the package is clothing, boxes, luggage, or several heavy items.</p>
            <p className="mt-6">For KNUST students, the same problem can mean travelling toward Adum or Kejetia to collect an item that has already reached Kumasi and made most of the journey. The final few kilometres can still become the student’s responsibility.</p>
            <p className="mt-6 font-semibold text-ink">These are grounded examples of the student experience that inspired Sender+. They are not fixed fares or national statistics.</p>
          </div>
        </div>

        <div className="mt-14 border-y border-ink/20 lg:mt-20">
          <div className="grid border-b border-ink/20 py-8 sm:grid-cols-[0.42fr_0.58fr] sm:items-end sm:py-10">
            <p className="font-display text-5xl font-bold tracking-[-0.055em] text-sender-red sm:text-7xl">2½–3 hours</p>
            <p className="mt-3 max-w-lg text-lg leading-7 text-charcoal sm:mt-0">just to collect something already in your city.</p>
          </div>
          <div className="grid border-b border-ink/20 py-8 sm:grid-cols-[0.42fr_0.58fr] sm:items-end sm:py-10">
            <p className="font-display text-5xl font-bold tracking-[-0.055em] text-sender-blue sm:text-7xl">GHS 130+</p>
            <p className="mt-3 max-w-lg text-lg leading-7 text-charcoal sm:mt-0">a round trip can reach this range in some scenarios when an Uber becomes necessary.</p>
          </div>
          <div className="grid py-8 sm:grid-cols-[0.42fr_0.58fr] sm:items-end sm:py-10">
            <p className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-[-0.045em] sm:text-6xl">Bags. Boxes.<br />Foodstuffs.</p>
            <p className="mt-3 max-w-lg text-lg leading-7 text-charcoal sm:mt-0">the last few kilometres can become the hardest part.</p>
          </div>
        </div>
      </Container>
    </Section>

    <Section aria-labelledby="semester-title" className="overflow-hidden bg-sender-blue">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-20">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em]">Start of semester</p>
            <h2 id="semester-title" className="mt-4 max-w-4xl font-display text-5xl font-bold uppercase leading-[0.98] tracking-[-0.055em] sm:text-7xl lg:text-8xl">You made it to campus.<br /><span className="text-white">Your bags shouldn’t become the next journey.</span></h2>
          </div>
          <div className="max-w-xl text-lg leading-8 text-ink/80">
            <p>Students return from across Ghana with foodstuffs, boxes, bags, personal belongings, and school supplies. Even after reaching their university city, the final trip from a transport terminal or pickup point to campus can become another difficult journey.</p>
            <p className="mt-6 font-display text-2xl font-bold leading-8 text-ink">Get yourself back to campus. Your belongings should have a simpler way to complete the journey.</p>
            <p className="mt-6">Sender+ is being built to make this final leg simpler, so students can focus on getting back to campus while their belongings are moved more conveniently.</p>
          </div>
        </div>
      </Container>
    </Section>

    <Section aria-labelledby="student-cta-title" className="bg-canvas">
      <Container className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-sender-red">Move with less friction</p><h2 id="student-cta-title" className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[0.95] tracking-[-0.05em] sm:text-6xl">From a package to a semester’s worth of belongings.</h2><Link href="/help" className="editorial-link mt-6 inline-flex font-bold">Questions about campus delivery?</Link></div>
        <Button href={getAppUrl("send")} className="shrink-0">Send a Package</Button>
      </Container>
    </Section>
  </>;
}
