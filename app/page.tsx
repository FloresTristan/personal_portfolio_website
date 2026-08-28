// import Image from "next/image";
import Header from "@/components/header";
import Main from "@/components/main";
import MobileNav from "@/components/mobile_nav";
// import ThemeToggle from "@/components/toggle_themes";
import "./globals.css";

export default function Home() {
  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 pb-24 font-sans md:px-12 md:py-16 lg:py-0 lg:pb-0">

      <div className="lg:flex lg:justify-between lg:gap-4">
        <Header/>
        <Main/>
      </div>
      <MobileNav/>
    </div>
  );
}
