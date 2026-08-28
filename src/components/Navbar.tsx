"use client";

import Link from "next/link";
import {
  FaBookOpen,
  FaGraduationCap,
  FaHome,
  FaPenNib,
  FaFlask,
  FaEnvelope,
  FaBars,
} from "react-icons/fa";

const navItems = [
  {
    name: "হোম",
    href: "/",
    icon: FaHome,
  },
  {
    name: "শিক্ষা",
    href: "/teaching",
    icon: FaGraduationCap,
  },
  {
    name: "সাহিত্য",
    href: "/literature",
    icon: FaPenNib,
  },
  {
    name: "গবেষণা",
    href: "/research",
    icon: FaFlask,
  },
  {
    name: "যোগাযোগ",
    href: "/contact",
    icon: FaEnvelope,
  },
];

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Bamboo Navbar */}
        <div className="relative flex min-h-20 items-center rounded-2xl border border-[#315d3b] bg-[#0a160e]/95 px-3 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-5">
          
          {/* Bamboo texture / highlight */}
          <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#789b4c] to-transparent opacity-70" />

          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute -left-20 top-1/2 h-32 w-56 -translate-y-1/2 rounded-full bg-[#285c38]/10 blur-3xl" />
            <div className="absolute -right-20 top-1/2 h-32 w-56 -translate-y-1/2 rounded-full bg-[#789b4c]/5 blur-3xl" />
          </div>

          {/* Logo */}
          <div className="navbar-start relative z-10">
            <Link
              href="/"
              className="group flex items-center gap-3"
              aria-label="মুহাম্মদ আমিনুল ইসলাম - হোম"
            >
              {/* Bamboo Logo */}
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#6f9148] bg-gradient-to-br from-[#315f3c] to-[#132d1c] shadow-[inset_0_1px_4px_rgba(180,200,120,0.25),0_4px_15px_rgba(0,0,0,0.3)] transition-all duration-300 group-hover:border-[#9bb967] group-hover:shadow-[inset_0_1px_4px_rgba(180,200,120,0.3),0_0_20px_rgba(111,145,72,0.2)]">
                <span className="font-serif text-2xl font-semibold text-[#edf4df]">
                  আ
                </span>

                {/* Bamboo node */}
                <span className="absolute -right-1 top-2 h-1.5 w-1.5 rounded-full bg-[#9bb967]" />
                <span className="absolute -left-1 bottom-3 h-1.5 w-1.5 rounded-full bg-[#6f9148]" />
              </div>

              <div className="hidden md:block">
                <p className="font-serif text-base font-semibold leading-tight text-[#edf4df] lg:text-lg">
                  মুহাম্মদ আমিনুল ইসলাম
                </p>

                <p className="mt-1 text-[11px] tracking-wide text-[#9aaa8c]">
                  সহকারী অধ্যাপক, বাংলা
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="navbar-center relative z-10 hidden lg:flex">
            <nav>
              <ul className="flex items-center gap-1">
                {navItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.href} className="group relative">
                      <Link
                        href={item.href}
                        className="relative flex min-w-24 flex-col items-center justify-center gap-1.5 px-3 py-2.5 text-[#aeb9a8] transition-all duration-300 hover:text-[#edf4df]"
                      >
                        {/* Bamboo Segment */}
                        <span className="absolute inset-0 -z-10 rounded-xl border border-transparent bg-[#14291a]/40 opacity-0 transition-all duration-300 group-hover:border-[#355f3d] group-hover:bg-[#1b3823] group-hover:opacity-100" />

                        {/* Bamboo joint */}
                        {index !== navItems.length - 1 && (
                          <span className="absolute -right-1 top-1/2 h-8 w-px -translate-y-1/2 bg-[#355b3b]" />
                        )}

                        <Icon className="text-sm text-[#789b4c] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-[#a4c26d]" />

                        <span className="whitespace-nowrap text-xs font-medium">
                          {item.name}
                        </span>

                        {/* Bottom bamboo accent */}
                        <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[#8aa95b] transition-all duration-300 group-hover:w-8" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Mobile Navigation */}
          <div className="navbar-end relative z-10 lg:hidden">
            <div className="dropdown dropdown-end">
              <button
                tabIndex={0}
                className="btn btn-ghost btn-circle text-[#9aaa8c] hover:bg-[#1b3823] hover:text-[#edf4df]"
                aria-label="Navigation menu"
              >
                <FaBars className="text-lg" />
              </button>

              <ul
                tabIndex={0}
                className="menu dropdown-content z-50 mt-4 w-64 rounded-2xl border border-[#315d3b] bg-[#0c1b11] p-2 shadow-[0_15px_40px_rgba(0,0,0,0.5)]"
              >
                {/* Mobile menu heading */}
                <li className="pointer-events-none mb-1">
                  <div className="flex items-center gap-3 border-b border-[#294a31] px-4 py-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6f9148] bg-[#1d3b25] font-serif text-lg text-[#edf4df]">
                      আ
                    </div>

                    <div>
                      <p className="font-serif text-sm font-semibold text-[#edf4df]">
                        মুহাম্মদ আমিনুল ইসলাম
                      </p>
                      <p className="text-[10px] text-[#899987]">
                        সহকারী অধ্যাপক, বাংলা
                      </p>
                    </div>
                  </div>
                </li>

                {navItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="my-0.5 gap-3 rounded-xl px-4 py-3 text-sm text-[#aeb9a8] transition-colors duration-200 hover:bg-[#1b3823] hover:text-[#edf4df]"
                      >
                        <Icon className="text-[#789b4c]" />
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

