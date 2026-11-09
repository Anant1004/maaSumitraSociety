import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { StickySocials } from "./StickySocials";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-[#e02028] selection:text-white">
      <Header />
      <StickySocials />
      <main className="flex-1 mt-[115px] sm:mt-[130px] md:mt-[152px]">{children}</main>
      <Footer />
    </div>
  );
}
