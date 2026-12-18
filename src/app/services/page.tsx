import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CompanyAndServicesSection } from "@/components/sections/company-and-services";

export const metadata: Metadata = {
  title: "SN Tech Solutions services",
  description: "Explore Satvik Nayak’s web, networking, IT and security services and request a quote.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content"><CompanyAndServicesSection /></main>
      <Footer />
    </>
  );
}
