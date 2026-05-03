import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Roastery } from "@/components/sections/Roastery";
import { MenuSection } from "@/components/sections/MenuSection";
import { Gallery } from "@/components/sections/Gallery";
import { Reservation } from "@/components/sections/ReservationForm";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Roastery />
      <MenuSection />
      <Gallery />
      <Reservation />
      <Contact />
    </>
  );
}
