import { Decorations } from "@/components/aura/decorations";
import { Header } from "@/components/aura/header";
import { Hero } from "@/components/aura/hero";
import { Benefits } from "@/components/aura/benefits";
import { Services } from "@/components/aura/services";
import { Promotions } from "@/components/aura/promotions";
import { Packages } from "@/components/aura/packages";
import { Testimonials } from "@/components/aura/testimonials";
import { FAQ } from "@/components/aura/faq";
import { CTASection } from "@/components/aura/cta-section";
import { Footer } from "@/components/aura/footer";
import { FloatingButtons } from "@/components/aura/floating-buttons";
import { BookingModal } from "@/components/aura/booking-modal";
import { AdminDrawer } from "@/components/aura/admin-drawer";
import { ThemePanel } from "@/components/aura/theme-panel";

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-background">
      {/* Decorative overlay */}
      <Decorations />

      {/* Sticky header */}
      <Header />

      {/* Main content */}
      <main className="flex-1 relative z-10">
        <Hero />
        <Benefits />
        <Services />
        <Promotions />
        <Packages />
        <Testimonials />
        <FAQ />
        <CTASection />
      </main>

      {/* Sticky footer (mt-auto keeps it at bottom on short pages) */}
      <Footer />

      {/* Floating action buttons */}
      <FloatingButtons />

      {/* Modals & drawers */}
      <BookingModal />
      <AdminDrawer />
      <ThemePanel />
    </div>
  );
}
