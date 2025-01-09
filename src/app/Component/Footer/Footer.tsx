"use client";
import Link from "next/link";
import React from "react";
import { useState } from "react";

type FooterProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>;

const Footer: React.FC<FooterProps> = (props) => {
  const [data, setData] = useState<any[]>([]);

  return (
    <>
      <footer className="w-full grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 p-4 md:p-10 bg-black text-white">
        <section className="flex flex-col items-start md:items-start space-y-4">
          <h4 className="text-lg font-semibold text-blue-400">Reach us</h4>
          <p className="text-base">
            Meta Cognitive Technologies Pvt Ltd <br />
            #714A, Spencer plaza phase 2,
            <br /> 7th floor, Anna Road,
            <br /> Chennai - 600002.
          </p>
          <div className="flex flex-col md:flex-row gap-2">
            <div className="flex items-center gap-2">
              <img
                alt="call icon"
                className="h-4 w-4"
                src={`.././footer_call.svg`}
              />
              <p className="text-sm">+91 7829696855</p>
            </div>
            <div className="flex items-center gap-2">
              <img
                alt="email icon"
                className="h-4 w-4"
                src={`.././footer_email.svg`}
              />
              <a
                href="mailto:support@gkcloud.ai"
                className="text-sm"
              >
                Hello@metacognitive.co.in
              </a>
            </div>
          </div>
        </section>

        <section className="flex flex-col items-start md:items-center space-y-4">
          <h4 className="text-lg font-semibold text-green-500">Follow us</h4>
          <div className="flex flex-wrap gap-4">
            <Link
              href="https://twitter.com/meta-cognitive"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                alt="twitter icon"
                className="h-6 w-6"
                src={`.././Icon fa-brands-x-twitter.svg`}
              />
            </Link>
            <Link
              href="https://www.instagram.com/metacognitivecertifications/?igshid=NzZlODBkYWE4Ng%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                alt="instagram icon"
                className="h-6 w-6"
                src={`.././Icon akar-instagram-fill.svg`}
              />
            </Link>
            <Link
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                alt="youtube icon"
                className="h-6 w-6"
                src={`.././Icon feather-youtube.svg`}
              />
            </Link>
            <Link
              href="https://www.linkedin.com/company/meta-cognitive/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                alt="linkedIn icon"
                className="h-6 w-6"
                src={`.././Icon ion-social-linkedin-outline.svg`}
              />
            </Link>
            <Link
              href="https://www.facebook.com/people/Meta-Cognitive/61550610522824/?mibextid=ZbWKwL"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                alt="facebook icon"
                className="h-6 w-6"
                src={`.././Icon-facebook.svg`}
              />
            </Link>
          </div>
        </section>

        <section className="flex flex-col items-start md:items-center space-y-4">
          <h4 className="text-lg font-semibold text-purple-600">Company</h4>
          <div className="flex flex-col space-y-2">
            <Link href="/about" className="text-sm ">
              About Us
            </Link>
            <Link href="#" className="text-sm ">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm ">
              Terms of Use
            </Link>
          </div>
        </section>
      </footer>

      <div className="text-center py-4 bg-black text-white text-sm">
        © 2025 metacognitive.co.in
      </div>
    </>
  );
};

export default Footer;
