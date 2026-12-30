import type { Metadata } from "next";
import HomeView from "@/components/home/HomeView";

const title = "Consoless: describe a game and play it";
const description =
  "A demo of an open-source platform for making games by chatting. Prompts do not make real games yet.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, type: "website", url: "/" },
  twitter: { card: "summary", title, description },
};

export default function HomePage() {
  return <HomeView />;
}
