import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage/PlaceholderPage";

export const metadata: Metadata = { title: "Roster" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Roster"
      summary="This season's TUFF and Graze rosters, with captains and coaches."
    />
  );
}
