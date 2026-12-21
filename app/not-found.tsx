import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage/PlaceholderPage";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <PlaceholderPage title="Page not found" summary="That page doesn't exist. Try one of the links above." />;
}
