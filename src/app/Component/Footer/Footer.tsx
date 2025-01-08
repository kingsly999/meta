"use client";
import Link from "next/link";
import React from "react";
import { useState, useEffect } from "react";

type FooterProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> &
  Partial<{}>;

const Footer: React.FC<FooterProps> = (props) => {
  const [data, setData] = useState<any[]>([]);

  return (
    <>
      <footer className="w-full grid grid-cols-1 md:grid-cols-3 gap-10 mt-24  justify-around ">
        <section className="col-span-1 flex flex-col justify-center md:items-end z-10">
          <div className="  flex flex-col items-center justify-center space-y-4">
            <h4 className="text-lg font-semibold w-full  text-blue-400">
              Reach us
            </h4>
            <p className="text-[16px] text-white mt-2 w-full ">
              Meta Cognitive Technologies Pvt Ltd <br />
              #714A, Spencer plaza phase 2,
              <br /> 7th floor, Anna Road,
              <br /> Chennai - 600002.
            </p>

            <div className="mt-2 flex gap-3 w-full flex-col md:flex-row z-10">
              <div className="flex flex-row gap-2 items-center justify-start">
                <img
                  alt="call icon"
                  className="text-white h-4 w-4"
                  src={`.././footer_call.svg`}
                />
                <p className="text-sm text-white">+91 7829696855</p>
              </div>
              <div className="flex flex-row gap-2 items-center ">
                <img
                  alt="email icon"
                  className="text-white h-4 w-4"
                  src={".././footer_email.svg"}
                />
                <a
                  href="mailto:support@gkcloud.ai"
                  className="text-sm text-white"
                >
                  Hello@metacognitive.co.in
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col col-span-1 md:items-center justify-start z-10">
          <div className="  flex flex-col items-start justify-start ">
            <h4 className="text-lg font-semibold text-green-500 text-start w-full">
              Follow us
            </h4>

            <div className="flex flex-col items-start  justify-start gap-3 mt-2">
              <div className="flex flex-row  gap-5 justify-start">
                <Link
                  href="https://twitter.com/meta-cognitive"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <img
                    alt="twitter icon"
                    className="text-white h-6 w-6"
                    src={`.././Icon fa-brands-x-twitter.svg`}
                  />
                </Link>
                <Link
                  href="https://www.instagram.com/metacognitivecertifications/?igshid=NzZlODBkYWE4Ng%3D%3D"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <img
                    alt="instagram icon"
                    className="text-white h-6 w-6"
                    src={`.././Icon akar-instagram-fill.svg`}
                  />
                </Link>
                <Link
                  href="https://www.youtube.com/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <img
                    alt="youtube icon"
                    className="text-white h-6 w-8 "
                    src={`.././Icon feather-youtube.svg`}
                  />
                </Link>
              </div>
              <div className="flex flex-row  w-full gap-5 justify-start">
                <Link
                  href="https://www.linkedin.com/company/meta-cognitive/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <img
                    alt="linkedIn icon"
                    className="text-white h-6 w-6"
                    src={`.././Icon ion-social-linkedin-outline.svg`}
                  />
                </Link>
                <Link
                  href="https://www.facebook.com/people/Meta-Cognitive/61550610522824/?mibextid=ZbWKwL"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <img
                    alt="facebook icon"
                    className="text-white h-6 w-6"
                    src={`.././Icon-facebook.svg`}
                  />
                </Link>
              </div>

              {/* <img src="./iso.png" alt="ISO/IEC 27018:2019" style={{height:"100px"}}/> */}
            </div>
          </div>
        </section>
        <section className="flex flex-col col-span-1 md:items-center justify-start z-10">
          <div className="flex flex-col items-start justify-start space-y-4">
            <h4 className="text-lg font-semibold text-purple-600 text-start w-full">
              {" "}
              Company
            </h4>

            <div className="flex flex-col items-start justify-start lg:justify-start gap-3">
              <Link href="/about" className="text-sm text-white">
                About Us
              </Link>
              <Link href="#" className="text-sm text-white">
                Privacy Policy
              </Link>

              <Link href="#" className="text-sm text-white ">
                Terms of Use
              </Link>
            </div>
          </div>
        </section>
        {/* <section className="col-span-2 flex flex-col items-center justify-center">
        
        
        </section> */}
      </footer>

      <div className="z-10 flex flex-row items-center md:justify-center cursor-pointer text-white text-base font-semibold ">
        © 2025 metacognitive.co.in
      </div>
    </>
  );
};

export default Footer;
