"use client"
import Image from "next/image";
import Landing from "./Component/Landing";
import Header from "./Component/Header/Header";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { Vortex } from "@/components/ui/vortex";
import Services from "./Component/Services/Services";
import Shortdescription from "./Component/Shortdescription/Shortdescription";
import TestimonialSection from "./Component/Testimonial/TestimonialSection";
import Partner from "./Component/Partners/Partner";
import Popularcourse from "./Component/Popularcourse/Popularcourse";
import Footer from "./Component/Footer/Footer";
import Technologies from "./Component/Technologies/Technologies";
import Why_us from "./Component/Why-us/Why-us";
import Popular_courses from "./Component/Popularcourse/Popularcourse";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Nasscom from "./Component/Nasscom/Nasscom";
export default function Home() {
      const container = useRef<HTMLDivElement | null>(null);
      const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
      });
      const bg = useTransform(scrollYProgress, [0,0.02, 0.5], ["transparent","transparent","black"]);
      const [backgroundColor, setBackgroundColor] = useState("transparent");

      // Update backgroundColor whenever bg changes
      useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const currentBg = bg.get(); // Get the current value of bg
        console.log(latest,bg.get());
        
        setBackgroundColor(currentBg);
      });
   
  return (
<div className="h-full w-full " ref={container}>

  <Header background={backgroundColor} />
    <Landing/>
              <Popular_courses/> 
              <Nasscom/>

    <Partner/>
<Services/>
<Technologies/>
<TestimonialSection/>
<Footer/>
    </div>
  );
}
