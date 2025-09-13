import { useState } from "react";

export default function Header({ onOpen }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-gradient-to-r from-indigo-700 to-purple-600 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold text-lg">
            PG
          </div>
          <span className="text-lg sm:text-xl font-semibold tracking-tight">
            PromoGenie
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a
            href="#features"
            className="hover:text-yellow-300 transition-colors"
          >
            Features
          </a>
          <a href="#demo" className="hover:text-yellow-300 transition-colors">
            Demo
          </a>
          <a
            href="#dashboard"
            className="hover:text-yellow-300 transition-colors"
          >
            Dashboard
          </a>
        </nav>

        {/* CTA */}
        <div className="hidden sm:flex items-center">
          <button
            onClick={onOpen}
            className="bg-white text-indigo-700 font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-slate-100 transition"
          >
            Generate Campaign
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="px-3 py-2 bg-white/20 rounded-md hover:bg-white/30 transition"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white text-slate-800 shadow-lg z-50 transform transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <span className="font-semibold text-lg text-indigo-700">
            PromoGenie
          </span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-500 hover:text-slate-700 text-xl"
          >
            ✕
          </button>
        </div>
        <nav className="flex flex-col gap-4 px-6 py-6 text-base">
          <a
            href="#features"
            className="hover:text-indigo-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Features
          </a>
          <a
            href="#demo"
            className="hover:text-indigo-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Demo
          </a>
          <a
            href="#dashboard"
            className="hover:text-indigo-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Dashboard
          </a>
        </nav>
        <div className="px-6 mt-auto">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpen?.();
            }}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition"
          >
            Generate Campaign
          </button>
        </div>
      </div>
    </header>
  );
}
