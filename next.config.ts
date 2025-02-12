import type { NextConfig } from "next";
import { basepath } from "@/app/common/constants";
const nextConfig: NextConfig = {
  reactStrictMode: false, 
  basePath:basepath,
  devIndicators :{
    appIsrStatus:false
  }
};

export default nextConfig;
