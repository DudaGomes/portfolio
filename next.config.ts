import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    agentFeedback: false,
    globalNotFound: true,
  },
};

export default nextConfig;
