import { HomePage } from "../lib/pages";
import { homeMetadata } from "../lib/seo";

export const metadata = homeMetadata("ko");

export default function Page() {
  return <HomePage lang="ko" />;
}
