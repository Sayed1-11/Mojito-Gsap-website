import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
gsap.registerPlugin(ScrollTrigger, SplitText);

export const App = () => {
  return (
    <div className="flex-center h-[100vh]">
      <h1 className="text-3xl  text-red-500">Home</h1>
    </div>
  )
}
