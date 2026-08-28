"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import ThemeToggle from "@/components/toggle_themes";

export default function TopBar() {
  const pathname = usePathname();

  return (
    <div className="sticky z-50 top-2 px-4 md:top-5 md:px-10 flex justify-end items-center gap-3">
      {pathname !== "/" && (
        <Link
          href="/"
          className="btn border rounded-full opacity-100 duration-200 transition-all border-base-200"
          aria-label="Back to Home"
        >
          <FiArrowLeft />
        </Link>
      )}
      <ThemeToggle />
    </div>
  );
}
