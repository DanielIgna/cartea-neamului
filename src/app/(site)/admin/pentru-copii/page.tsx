import { AdminCategoryList } from "@/components/admin/MagazinAdmin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Pentru copii · Admin" };

/** Admin → Pentru copii: comutatorul rubricii, produsele (cu vânzări) și ultimele comenzi. */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  return <AdminCategoryList category="copii" q={await searchParams} />;
}
