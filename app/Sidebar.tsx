"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Bookmark,
  Settings
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const linkStyle = (path: string) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
      pathname === path
        ? "bg-white text-black font-semibold shadow"
        : "text-gray-300 hover:text-white hover:bg-gray-800"
    }`;

  return (
    <aside className="w-64 bg-black text-white p-6 flex flex-col gap-8 shadow-xl">

      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent tracking-tight">
        Factory
      </h1>

      <nav className="flex flex-col gap-2 text-lg">

        <Link className={linkStyle("/")} href="/">
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        <Link className={linkStyle("/generate")} href="/generate">
          <FileText size={20} />
          Generate Script
        </Link>

        <Link className={linkStyle("/saved")} href="/saved">
          <Bookmark size={20} />
          Saved Scripts
        </Link>

        <Link className={linkStyle("/settings")} href="/settings">
          <Settings size={20} />
          Settings
        </Link>

      </nav>
    </aside>
  );
}
