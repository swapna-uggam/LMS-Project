"use client";

import { usePathname } from "next/navigation";
import Navbar from "./components/Navbar";
import CheckAuth from "../lib/CheckAuth";

export default function ClientLayout({ children }) {
  const pathname = usePathname();

  // Hide Navbar on login page
  const hideNavbar = pathname === "/";

  return (
    <>
    <CheckAuth>
      {!hideNavbar && <Navbar />}
      <main>{children}</main>
      </CheckAuth>
    </>
  );
}
