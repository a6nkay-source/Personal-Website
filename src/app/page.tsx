import { About } from "@/components/About";
import { Finale } from "@/components/Finale";
import { Hero } from "@/components/Hero";
import { Interests } from "@/components/Interests";
import LabBackground from "@/components/lab/LabBackground";
import { Nav } from "@/components/Nav";
import { Stations } from "@/components/Stations";
import { Timeline } from "@/components/Timeline";
import { Workstations } from "@/components/Workstations";

export default function Home() {
  return (
    <>
      <LabBackground />
      <Nav />
      <main id="main">
        <Hero />
        <Stations />
        <Workstations />
        <About />
        <Interests />
        <Timeline />
        <Finale />
      </main>
    </>
  );
}
