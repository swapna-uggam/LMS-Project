"use client";

import { usePathname } from "next/navigation";
import Navbar from "./components/Navbar";

export default function ClientLayout({ children }) {
  const pathname = usePathname();

  // Hide Navbar on login page
  const hideNavbar = pathname === "/";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <main>{children}</main>
    </>
  );
}
