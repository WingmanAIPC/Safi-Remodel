import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { About } from "@/components/sections/About";
import { Drawers } from "@/components/sections/Drawers";
import { GiftCards } from "@/components/sections/GiftCards";
import { Hero } from "@/components/sections/Hero";
import { Instagram } from "@/components/sections/Instagram";
import { Interlude } from "@/components/sections/Interlude";
import { Menu } from "@/components/sections/Menu";
import { PrivateEvents } from "@/components/sections/PrivateEvents";
import { Ribbon } from "@/components/sections/Ribbon";
import { Safitone } from "@/components/sections/Safitone";
import { SayHello } from "@/components/sections/SayHello";
import { Visit } from "@/components/sections/Visit";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Safitone />
        <Menu />
        <Interlude />
        <Ribbon />
        <PrivateEvents />
        <GiftCards />
        <Visit />
        <SayHello />
        <Instagram />
      </main>
      <Footer />
      <Drawers />
    </>
  );
}
