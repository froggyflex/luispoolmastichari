import type { Metadata } from "next";
import MenuPage from "./MenuPage";

export const metadata: Metadata = {
  title: "Pool Bar Menu",
  description: "Breakfast, lunch, Greek dishes, snacks and drinks at Luis Pool Mastichari in Kos.",
  alternates: {
    canonical: "/menu",
    languages: { en: "/menu", it: "/menu/italian" },
  },
};

export default function EnglishMenuPage() {
  return <MenuPage language="en" />;
}
