import { redirect } from "next/navigation";

import { CreatorsScreen } from "@/components/creators-screen";
import { loadEnabledCountries } from "@/lib/remote";
import { requireSession } from "@/lib/session";

export default async function CreatorsPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: string; q?: string }>;
}) {
  const session = await requireSession();
  if (session.role === "tcc") redirect("/storefront");
  const params = await searchParams;
  const countries = await loadEnabledCountries();
  return (
    <CreatorsScreen
      countries={countries}
      initialCountry={params.country ?? ""}
      initialQuery={params.q ?? ""}
    />
  );
}
