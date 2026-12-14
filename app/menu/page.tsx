import { createPageMetadata } from "@/lib/seo";
import { MenuExplorer } from "./components/menu-explorer";

export const metadata = createPageMetadata(
  "Menu",
  "Explore JOUKH’s curries, biryani, grills and small plates with dish photos and spice ratings.",
  "/menu",
);

export default function MenuPage() {
  return <MenuExplorer />;
}
