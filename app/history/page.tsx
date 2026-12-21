import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage/PlaceholderPage";

export const metadata: Metadata = { title: "History" };

export default function Page() {
  return (
    <PlaceholderPage
      title="History"
      summary="Texas Men's Ultimate since 1978: past teams, results, and program milestones."
    />
  );
}
