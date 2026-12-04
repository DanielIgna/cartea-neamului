import { readVariant, type VariantParams } from "@/lib/public-variant-server";

/** Nota „încă doar în română” o pun paginile românești înseși (src/components/continut/NamePages.tsx), nu secțiunea. */
export default async function SectionLayout({ children, params }: { children: React.ReactNode } & VariantParams) {
  await readVariant({ params });
  return children;
}
