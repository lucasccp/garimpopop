import { createFileRoute } from "@tanstack/react-router";
import { LandingMetrics } from "@/components/landing/LandingMetrics";
import { marketingMetricsAvailable } from "@/lib/admin/marketing-metrics.functions";
import { landingConfig } from "@/config/landing";
import { getGroupAvailability } from "@/lib/landing-rules";
import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { GroupAvailability } from "@/components/landing/GroupAvailability";
import { MarketplaceStrip } from "@/components/landing/MarketplaceStrip";
import { FeaturedOffers } from "@/components/landing/FeaturedOffers";
import { ProductShowcase } from "@/components/landing/ProductShowcase";
import { BenefitsGrid } from "@/components/landing/BenefitsGrid";
import { CategoriesSection } from "@/components/landing/CategoriesSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { MeetPopinho } from "@/components/landing/MeetPopinho";
import { Footer } from "@/components/landing/Footer";
import { StickyMobileCTA } from "@/components/landing/StickyMobileCTA";
import { SocialProofToast } from "@/components/landing/SocialProofToast";

const TITLE = "Garimpo Pop — Achados incríveis. Preços melhores.";
const DESCRIPTION =
  "O Popinho garimpa ofertas, cupons e achadinhos e envia direto no seu WhatsApp. 100% gratuito, sem mensalidade e sem compromisso.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "preload",
        as: "image",
        href: "/assets/mascot/popinho-principal.png",
        fetchPriority: "high",
      },
    ],
  }),
  loader: () => marketingMetricsAvailable(),
  component: Index,
});

function Index() {
  const metricsEnabled = Route.useLoaderData();
  const { visibility, copy, featuredOffers, socialProof } = landingConfig;
  const availability = getGroupAvailability(landingConfig.groupAvailability);
  const availabilityNote =
    availability.status === "available" ||
    availability.status === "filling" ||
    availability.status === "last_spots"
      ? `${availability.spotsLeft.toLocaleString("pt-BR")} vagas disponíveis`
      : undefined;

  return (
    <>
      {visibility.announcementBar && (
        <AnnouncementBar
          message={copy.announcement}
          {...(availabilityNote ? { availabilityNote } : {})}
        />
      )}
      <Header />
      <main>
        <HeroSection />
        {visibility.groupAvailability && availability.status !== "unavailable" && (
          <div className="bg-background px-5 pb-6 sm:px-8">
            <div className="mx-auto max-w-6xl">
              <GroupAvailability snapshot={availability} />
            </div>
          </div>
        )}
        <MarketplaceStrip />
        {featuredOffers.items.length === 0 && <ProductShowcase />}
        {visibility.featuredOffers && (
          <FeaturedOffers status={featuredOffers.status} items={featuredOffers.items} />
        )}
        <BenefitsGrid />
        <HowItWorks />
        <CategoriesSection />
        <MeetPopinho />
      </main>
      <Footer />
      {metricsEnabled && <LandingMetrics />}
      {visibility.stickyMobileCta && <StickyMobileCTA />}
      {visibility.socialProof && (
        <SocialProofToast
          events={socialProof.events}
          displayMs={socialProof.displayMs}
          gapMs={socialProof.gapMs}
        />
      )}
    </>
  );
}
