import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Naše Next.js postavke idu ovdje
};

// withPayload "omota" našu konfiguraciju i ubaci sve što Payload treba
export default withPayload(nextConfig);
