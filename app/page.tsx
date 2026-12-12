import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { Ticker, Stats } from '@/components/site/ticker-stats'
import { Why } from '@/components/site/why'
import { About } from '@/components/site/about'
import { Cuisines } from '@/components/site/cuisines'
import { Galley } from '@/components/site/galley'
import { Timeline } from '@/components/site/timeline'
import { Contact } from '@/components/site/contact'
import { Footer, WhatsAppFloat } from '@/components/site/footer'
import { ShipDivider } from '@/components/site/fx'
import { Credit } from '@/components/site/credit'

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Stats />
        <ShipDivider from="ink" to="background" />
        <Why />
        <About />
        <Cuisines />
        <ShipDivider from="ink" to="background" />
        <Galley />
        <Timeline />
        <Contact />
      </main>
      <Footer />
      <Credit />
      <WhatsAppFloat />
    </>
  )
}
