"use client";
import { useEffect, useState } from "react";
 
const FixedImage: React.FC = () => {
  const [position, setPosition] = useState('');
  const [positionR, setPositionR] = useState('');
  const [positionL, setPositionL] = useState('');
  const [isCentered, setIsCentered] = useState(false);
  const [scale, setScale] = useState(1);
  const [opacity, setOpacity] = useState(1);
  const [isMerged, setIsMerged] = useState(false);
 
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 100 && !isCentered) {
        setPosition('top-1 translate-y-[-380%]');
        setPositionR('translate-x-[20%]');
        setPositionL('translate-x-[-20%]');
        setIsCentered(true);
      } else if (scrollY <= 100 && isCentered) {
        setPosition('');
        setPositionR('');
        setPositionL('')
        setIsCentered(false);
      }
 
      const newScale = Math.min(1 + scrollY / 300, 1.5);
      const newOpacity = Math.max(1 - scrollY / 500, 0.2);
      setScale(newScale);
      setOpacity(newOpacity);
      setIsMerged(newScale >= 1.5);
    };
 
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isCentered]);
 
  return (
    <div className="fixed w-full h-screen flex justify-center items-center bg-black overflow-hidden">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
        src="/video/ai-bg.mp4"
        autoPlay
        loop
        muted
      ></video>
      <img
        src="/logo/mc1.png"
        alt="Fixed Image"
        className="absolute transition-transform ease-in-out duration-500 -mt-20 -ml-5"
        style={{
          transform: `scale(${scale})`,
          opacity: opacity,
          width: "200px",
          height: "200px",
        }}
      />
      <div className="relative z-10 flex flex-col items-center justify-center text-center text-white space-y-10 px-4">
        {isMerged ? (
          <p className="text-sm md:text-xl duration-500 mt-6 max-w-3xl text-justify">
            At Metacognitive, we are dedicated to harnessing the power of AI to
            deliver transformative learning experiences for students and
            professionals alike. Our curriculum empowers learners to develop
            critical thinking, problem-solving, and self-regulation skills
            essential for success in today's dynamic world.
          </p>
        ) : (
          <div className={`flex flex-col md:flex-row gap-6 md:gap-56`}>
            <p className={`text-sm md:text-xl mt-6 max-w-3xl text-justify transition-transform ease-in duration-300 ${positionR}`}>
              At Metacognitive, we are dedicated to harnessing the power of AI
              to deliver transformative learning experiences for students and
              professionals alike.
            </p>
            <p className={`text-sm md:text-xl mt-6 max-w-3xl text-justify transition-transform ease-in duration-500 ${positionL}`}>
              Our curriculum empowers learners to develop critical thinking,
              problem-solving, and self-regulation skills essential for success
              in today's dynamic world.
            </p>
          </div>
        )}
 
        <h2 className={`text-purple-600 text-2xl md:text-6xl font-bold transition-all ease-in-out duration-500 ${position}`}>
          Meta Cognitive
        </h2>
      </div>
    </div>
  );
};
 
export default FixedImage;