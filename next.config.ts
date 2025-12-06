import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // turbopack: {
  //   rules: {
  //     "*.html": {
  //       loaders: ["ignore-loader"],
  //     },
  //   },
  // },
  // webpack: (config, { isServer }) => {
  //   if (!isServer) {
  //     config.resolve.alias["@tensorflow/tfjs-node"] =
  //       require.resolve("./empty-module.js");
  //     config.resolve.alias["nock"] = require.resolve("./empty-module.js");
  //   }
  //   return config;
  // },
};

export default nextConfig;
