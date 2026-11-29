import RootShell, { baseMetadata, viewport } from "../RootShell";

export const metadata = baseMetadata;
export { viewport };

export default function KoLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="ko">{children}</RootShell>;
}
