import { Header } from "@/components/ui/header"; 
import { HeroSection } from "@/components/ui/hero"; 
import { LogosSection } from "@/components/ui/logo"; 
export default function HomePage() {
  return (
    <div className="flex w-full flex-col">
      <Header />
      <main className="grow">
        <HeroSection />
        <LogosSection />
      </main>
    </div>
  );
}