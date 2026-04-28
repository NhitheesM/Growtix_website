import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import StickyAuditCTA from "@/components/StickyAuditCTA";

const BeforeAfter = dynamic(() => import("@/components/BeforeAfter"));
const CaseStudies = dynamic(() => import("@/components/CaseStudies"));
const GrowthEngine = dynamic(() => import("@/components/Services"));
const DashboardMetrics = dynamic(() => import("@/components/DashboardMetrics"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const FinalCTA = dynamic(() => import("@/components/FinalCTA"));
const Contact = dynamic(() => import("@/components/Contact"));

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BeforeAfter />
      <CaseStudies />
      <GrowthEngine />
      <DashboardMetrics />
      <Testimonials />
      <FinalCTA />
      <Contact />
      <Footer />
      <StickyAuditCTA />
    </main>
  );
}
