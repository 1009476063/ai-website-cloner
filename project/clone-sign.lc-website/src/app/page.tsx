import { TopBanner } from "@/components/TopBanner";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { LoadControlEngine } from "@/components/LoadControlEngine";
import { Injection } from "@/components/Injection";
import { InAppUpdate } from "@/components/InAppUpdate";
import { Features } from "@/components/Features";
import { FileManagement } from "@/components/FileManagement";
import { Workflow } from "@/components/Workflow";
import { Identity } from "@/components/Identity";
import { Support } from "@/components/Support";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TopBanner />
      <Navigation />
      <main>
        <Hero />
        <LoadControlEngine />
        <Injection />
        <InAppUpdate />
        <Features />
        <FileManagement />
        <Workflow />
        <Identity />
        <Support />
      </main>
      <Footer />
    </>
  );
}
