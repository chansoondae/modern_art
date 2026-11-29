/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true, // /works/14/ → out/works/14/index.html (정적 호스팅에서 그대로 열림)
  // 국문·영문 루트 레이아웃이 따로 있어서, 404 화면은 app/global-not-found.tsx 하나로 만듦
  experimental: { globalNotFound: true },
  devIndicators: false, // 개발 중 좌측 하단 Next.js 배지가 하단 플레이어를 가리지 않도록
};
export default nextConfig;
