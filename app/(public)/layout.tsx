import { ClarityAnalytics } from "@/components/layout/ClarityAnalytics";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ServiceWorkerRegistration from "@/components/layout/ServiceWorkerRegistration";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ServiceWorkerRegistration />
      <ClarityAnalytics />
      <Header />
      <div
        className="transition-all duration-[700ms] origin-[center_458px] ease-[cubic-bezier(.16,1,.3,1)] "
        id="nav-animation"
      >
        {children}
      </div>
      <Footer />
    </>
  );
}