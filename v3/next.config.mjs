import { execSync } from "node:child_process"

// "updated" date in the footer: the last git commit that touched this folder.
// Falls back to the build date if git isn't available.
function lastUpdated() {
  let iso
  try {
    iso = execSync("git log -1 --format=%cs -- .", { encoding: "utf8" }).trim()
  } catch {}
  if (!iso) iso = new Date().toISOString().slice(0, 10)
  const [y, m] = iso.split("-")
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][Number(m) - 1]
  return `${month} ${y}`
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    LAST_UPDATED: lastUpdated(),
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
