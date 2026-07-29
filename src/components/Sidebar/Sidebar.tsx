import Image from "next/image";
import Link from "next/link";

import {
  LayoutDashboard,
  ScanLine,
  FileText,
  Bot,
  Search,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-80 h-screen bg-white border-r border-pink-100 shadow-xl flex flex-col">

      {/* Logo */}

      <div className="flex justify-center items-center py-6 border-b border-pink-100">
        <Image
          src="/Brainn.logo.png"
          alt="BRAIN CARE"
          width={420}
          height={220}
          priority
          className="w-full max-w-xs h-auto object-contain"
        />
      </div>

      {/* Menu */}

      <nav className="flex-1 px-5 py-6 space-y-3">

        {/* Accueil */}

        <Link
          href="/"
          className="flex items-center gap-4 w-full px-5 py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white shadow-lg font-semibold text-lg"
        >
          <LayoutDashboard size={24} />
          Accueil
        </Link>

        {/* Scanner */}

        <Link
          href="/scanner"
          className="flex items-center gap-4 w-full px-5 py-4 rounded-2xl hover:bg-pink-50 transition text-lg"
        >
          <ScanLine size={24} />
          Scanner
        </Link>

        {/* Documentation */}

        <button className="flex items-center gap-4 w-full px-5 py-4 rounded-2xl hover:bg-pink-50 transition text-lg">
          <FileText size={24} />
          Documentation
        </button>

        {/* Assistant IA */}

        <button className="flex items-center gap-4 w-full px-5 py-4 rounded-2xl hover:bg-pink-50 transition text-lg">
          <Bot size={24} />
          Assistant IA
        </button>

        {/* Recherche */}

        <button className="flex items-center gap-4 w-full px-5 py-4 rounded-2xl hover:bg-pink-50 transition text-lg">
          <Search size={24} />
          Recherche
        </button>

        {/* Paramètres */}

        <button className="flex items-center gap-4 w-full px-5 py-4 rounded-2xl hover:bg-pink-50 transition text-lg">
          <Settings size={24} />
          Paramètres
        </button>

      </nav>

      {/* Version */}

      <div className="p-5">
        <div className="rounded-3xl bg-pink-50 p-5">

          <h3 className="font-bold text-pink-600 text-lg">
            Version 1.0
          </h3>

          <p className="text-sm text-gray-500 mt-2">
            Biomedical Repair & Intelligent Network
          </p>

        </div>
      </div>

    </aside>
  );
}