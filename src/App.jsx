import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
gsap.registerPlugin(ScrollTrigger, SplitText);

export const App = () => {
  return (
    <main>
      <Navbar></Navbar>
      <Hero></Hero>
      <div className="h-dvh bg-[#00000050]"></div>
    </main>
  )
}
