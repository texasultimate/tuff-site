import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage/PlaceholderPage";

export const metadata: Metadata = { title: "Calendar" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Calendar"
      summary="Practices, tournaments, and team events for the season."
    />
  );
}
