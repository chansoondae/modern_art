import RootShell, { baseMetadata, viewport } from "../RootShell";

export const metadata = baseMetadata;
export { viewport };

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
