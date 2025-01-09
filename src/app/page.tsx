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
import Nasscom from "./Component/Nasscom/Nasscom";
export default function Home() {
  return (
<div className="h-full w-full ">

  <Header />
    <Landing/>
              <Popular_courses/> 
              <Nasscom/>

    <Partner/>
    {/* <Shortdescription/> */}
<Services/>
<Technologies/>
{/* <Why_us/> */}
<TestimonialSection/>
<Footer/>
    </div>
  );
}
