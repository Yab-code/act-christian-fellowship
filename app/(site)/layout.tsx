import BrandSplash from "@/components/BrandSplash";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

/** The public website: splash, header and footer around every page. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BrandSplash />
      <Navbar />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
    </>
  );
}
