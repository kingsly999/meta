import type { Metadata } from "next";
import { Geist, Geist_Mono,Poppins } from "next/font/google";
import "./globals.css";
import { ToastContainer } from 'react-toastify';

import favicon from './favicon.ico'
import { basepath } from "./common/constants";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const roboto_mono = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  subsets: ["latin"],
  variable: "--font-poppins",
  style: ["normal"],
});
export const metadata: Metadata = {
  icons: {
    icon: `${basepath}/favicon.ico`, 
  },
  title: "Meta Cognitive",
  description: "LEARNING REDEFINED",
 
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" >
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${roboto_mono.variable} antialiased w-full`}
      >
        <ToastContainer/>
        {children}
      </body>
    </html>
  );
}
