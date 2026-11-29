import { WorkPage, toNo, workParams } from "../../../../lib/pages";
import { workMetadata } from "../../../../lib/seo";

type Props = { params: Promise<{ no: string }> };

export const dynamicParams = false;
export const generateStaticParams = workParams;

export async function generateMetadata({ params }: Props) {
  return workMetadata("en", toNo((await params).no));
}

export default async function Page({ params }: Props) {
  return <WorkPage lang="en" no={toNo((await params).no)} />;
}
