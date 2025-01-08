'use client'
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { useEffect, useState } from "react";

const Top_hiring_company: React.FC = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const images = [
    { src: "/Hiring-company/cog.png", alt: "Cognizant" },
    { src: "/Hiring-company/cap.png", alt: "Capgemini" },
    { src: "/Hiring-company/tcs.png", alt: "TCS" },
    { src: "/Hiring-company/aws.png", alt: "AWS" },
    { src: "/Hiring-company/hcl.png", alt: "HCL" },
    { src: "/Hiring-company/iibm.png", alt: "IBM" },
    { src: "/Hiring-company/microsoft.png", alt: "Microsoft" },
    { src: "/Hiring-company/oracle.png", alt: "Oracle" },
    { src: "/Hiring-company/cog.png", alt: "Cognizant" },
    { src: "/Hiring-company/cap.png", alt: "Capgemini" },
    { src: "/Hiring-company/tcs.png", alt: "TCS" },
    { src: "/Hiring-company/aws.png", alt: "AWS" },
    { src: "/Hiring-company/hcl.png", alt: "HCL" },
    { src: "/Hiring-company/iibm.png", alt: "IBM" },
    { src: "/Hiring-company/microsoft.png", alt: "Microsoft" },
    { src: "/Hiring-company/oracle.png", alt: "Oracle" },
  ];

  return (
    <div className="overflow-hidden m-0 p-0 z-50">
      <h2 className="text-center text-white text-2xl font-bold mb-4 px-6 z-50">Top Hiring Companies</h2>
      <div className="flex animate-scroll z-50">
        <div className="flex-shrink-0 w-full h-32 mx-4 z-50">
          {isClient && (
            <Marquee className="bg-white">
              {images.map((image, index) => (
                <Image
                  key={`${image.src}-${index}`}
                  src={image.src}
                  alt={image.alt}
                  width={128}
                  height={128}
                  className="object-contain z-50"
                />
              ))}
            </Marquee>
          )}
        </div>
      </div>
    </div>
  );
};

export default Top_hiring_company;
