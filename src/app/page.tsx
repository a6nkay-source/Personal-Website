import { Book } from "@/components/book/Book";
import { Intro } from "@/components/hospital/Intro";
import { Nav } from "@/components/hospital/Nav";

export default function Home() {
  return (
    <>
      <Intro />
      <Nav />
      <main id="main">
        <Book />
      </main>
    </>
  );
}
