import type { Metadata } from "next";
import { Baloo_2, DM_Sans } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import { AccountProvider } from "@/components/AccountProvider";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WelcomeCoupon } from "@/components/Coupon";
import { SiteChrome } from "@/components/SiteChrome";
import { AnnouncementBar } from "@/components/FastDelivery";
import { SocialBand } from "@/components/SocialBand";
import { PageTransition } from "@/components/PageTransition";
import { NavigationFeedback } from "@/components/NavigationFeedback";
import { ProposalMode } from "@/components/proposal/ProposalMode";
import "./globals.css";

const body = DM_Sans({ variable: "--font-body", subsets: ["latin"] });
const heading = Baloo_2({ variable: "--font-heading", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  title: "Yerko Mayorista · Tu socio en el ahorro",
  description: "Maqueta interactiva del supermercado mayorista online Yerko.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CL" data-scroll-behavior="smooth" className={`${body.variable} ${heading.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <CartProvider>
          <AccountProvider>
          <SiteChrome>
            <AnnouncementBar />
            <Header />
          </SiteChrome>
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteChrome>
            <SocialBand />
            <Footer />
            <WhatsAppButton />
          </SiteChrome>
          <NavigationFeedback />
          <CartDrawer />
          <WelcomeCoupon />
          <ProposalMode />
          </AccountProvider>
        </CartProvider>
      </body>
    </html>
  );
}
