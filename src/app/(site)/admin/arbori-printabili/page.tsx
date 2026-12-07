import { AdminCategoryList } from "@/components/admin/MagazinAdmin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Arbori printabili · Admin" };

/** Admin → Arbori printabili: comutatorul rubricii, produsele (cu vânzări) și ultimele comenzi. */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  return <AdminCategoryList category="arbori" q={await searchParams} />;
}
