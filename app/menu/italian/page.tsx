import type { Metadata } from "next";
import MenuPage from "../MenuPage";

export const metadata: Metadata = {
  title: "Menu del Pool Bar",
  description: "Colazione, pranzo, piatti greci, snack e bevande al Luis Pool Mastichari a Kos.",
  alternates: {
    canonical: "/menu/italian",
    languages: { en: "/menu", it: "/menu/italian" },
  },
};

export default function ItalianMenuPage() {
  return <MenuPage language="it" />;
}
