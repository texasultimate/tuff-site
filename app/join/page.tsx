import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage/PlaceholderPage";

export const metadata: Metadata = { title: "Join" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Join"
      summary="How to join TUFF and Graze: tryouts, practice times, what to expect your first year, and who to contact."
    />
  );
}
