import type { Metadata } from "next";
import Portfolio from "@/components/portfolio";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hasan Mesinovic | Software Developer & Portfolio",
    description:
      "Explore my projects, technical skills, education and professional experience.",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  return <Portfolio />;
}
