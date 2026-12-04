import { About, Experience } from "@/components/hospital/About";
import { Contact } from "@/components/hospital/Contact";
import { Hero } from "@/components/hospital/Hero";
import { DepartmentScene } from "@/components/hospital/DepartmentScene";
import { Intro } from "@/components/hospital/Intro";
import { IcuScene } from "@/components/hospital/IcuScene";
import { Nav } from "@/components/hospital/Nav";
import { WalkScene } from "@/components/hospital/WalkScene";
import { departments } from "@/content/departments";

export default function Home() {
  return (
    <>
      <Intro />
      <Nav />
      <main id="main">
        <Hero />
        <WalkScene />
        <IcuScene />
        {departments.map((d) => (
          <DepartmentScene key={d.id} dept={d} />
        ))}
        <About />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
