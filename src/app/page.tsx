import { About, Experience } from "@/components/hospital/About";
import { Contact } from "@/components/hospital/Contact";
import { Corridor } from "@/components/hospital/Corridor";
import { DepartmentScene } from "@/components/hospital/DepartmentScene";
import { IcuScene } from "@/components/hospital/IcuScene";
import { Nav } from "@/components/hospital/Nav";
import { WalkScene } from "@/components/hospital/WalkScene";
import { departments } from "@/content/departments";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Corridor />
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
