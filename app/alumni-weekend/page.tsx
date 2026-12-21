import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage/PlaceholderPage";

export const metadata: Metadata = { title: "Alumni Weekend" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Alumni Weekend"
      summary="Dates, schedule, and sign-up for the annual alumni weekend."
    />
  );
}
