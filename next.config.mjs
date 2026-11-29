/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  devIndicators: false, // 개발 중 좌측 하단 Next.js 배지가 하단 플레이어를 가리지 않도록
};
export default nextConfig;
