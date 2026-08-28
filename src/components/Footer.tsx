"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaBookOpen,
  FaGraduationCap,
  FaPenNib,
  FaFlask,
  FaEnvelope,
  FaArrowUp,
  FaArrowRight,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#050c07] text-[#edf4df]">

      {/* =====================================================
          BAMBOO DECORATION
      ====================================================== */}

      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden">
        {/* Dark gradient behind bamboo */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#102518]/70 to-transparent" />

        {/* Bamboo SVG */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute -top-4 left-1/2 w-[900px] -translate-x-1/2 opacity-90 sm:w-[1100px] lg:w-[1300px]"
        >
          <Image
            src="/Bambo.svg"
            alt=""
            width={1300}
            height={300}
            className="h-auto w-full"
          />
        </motion.div>
      </div>

      {/* =====================================================
          TOP BAMBOO DIVIDER
      ====================================================== */}

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-32 sm:px-8 lg:px-10">

        <div className="mb-14 flex items-center justify-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#315d3b]" />

          <motion.div
            animate={{
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#557844] bg-[#14291a] font-serif text-lg text-[#a4c26d] shadow-[0_0_20px_rgba(120,155,76,0.12)]"
          >
            আ
          </motion.div>

          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#315d3b]" />
        </div>

        {/* =================================================
            FOOTER CONTENT
        ================================================== */}

        <div className="grid gap-12 border-b border-[#203a27] pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">

          {/* Identity */}
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#557844] bg-[#14291a] font-serif text-xl text-[#a4c26d]">
                আ
              </div>

              <div>
                <h3 className="font-serif text-lg font-semibold text-[#edf4df]">
                  মুহাম্মদ আমিনুল ইসলাম
                </h3>

                <p className="mt-0.5 text-xs text-[#81927e]">
                  সহকারী অধ্যাপক, বাংলা
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-7 text-[#879685]">
              শিক্ষকতা, পাঠ, গবেষণা ও লেখালেখির মধ্য দিয়ে বাংলা ভাষা ও
              সাহিত্যের সঙ্গে এক দীর্ঘ যাত্রা।
            </p>

            <div className="mt-6 flex items-center gap-3 text-xs text-[#71826f]">
              <span className="h-px w-8 bg-[#557844]" />
              <span>শিক্ষক • লেখক • গবেষক</span>
            </div>
          </motion.div>

          {/* Literature */}
          <FooterColumn
            title="আমার লেখা"
            icon={<FaPenNib />}
            items={[
              {
                name: "সাহিত্য",
                href: "/literature",
              },
              {
                name: "গবেষণা",
                href: "/research",
              },
            ]}
          />

          {/* Academic */}
          <FooterColumn
            title="একাডেমিক"
            icon={<FaGraduationCap />}
            items={[
              {
                name: "শিক্ষা",
                href: "/teaching",
              },
              {
                name: "আমার পরিচয়",
                href: "/about",
              },
            ]}
          />

          {/* Contact */}
          <FooterColumn
            title="যোগাযোগ"
            icon={<FaEnvelope />}
            items={[
              {
                name: "বার্তা পাঠান",
                href: "/contact",
              },
            ]}
          />
        </div>

        {/* =================================================
            QUOTE / CLOSING MESSAGE
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
          }}
          className="relative mx-auto max-w-3xl py-12 text-center"
        >
          <FaBookOpen className="mx-auto mb-4 text-sm text-[#6f9148]" />

          <p className="font-serif text-base leading-8 text-[#9baa96] sm:text-lg">
            "সাহিত্য মানুষের মন, সমাজ, ইতিহাস, আবেগ ও সংস্কৃতি বোঝার
            এক অনন্য মাধ্যম।"
          </p>

          <div className="mx-auto mt-5 h-px w-10 bg-[#557844]" />
        </motion.div>

        {/* =================================================
            BOTTOM BAR
        ================================================== */}

        <div className="flex flex-col gap-5 border-t border-[#203a27] py-6 text-xs text-[#687867] sm:flex-row sm:items-center sm:justify-between">

          <p>
            © ২০২৬ মুহাম্মদ আমিনুল ইসলাম। সকল অধিকার সংরক্ষিত।
          </p>

          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 self-start text-[#82947d] transition-colors duration-300 hover:text-[#a4c26d] sm:self-auto"
          >
            <span>উপরে ফিরে যান</span>

            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#315d3b] transition-all duration-300 group-hover:border-[#6f9148] group-hover:bg-[#14291a]">
              <FaArrowUp className="text-[10px] transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>

      {/* =====================================================
          BOTTOM BAMBOO GLOW
      ====================================================== */}

      <motion.div
        animate={{
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-[80%] -translate-x-1/2 rounded-full bg-[#315d3b]/10 blur-[100px]"
      />
    </footer>
  );
};

/* =========================================================
   FOOTER COLUMN
========================================================= */

type FooterColumnProps = {
  title: string;
  icon: React.ReactNode;
  items: {
    name: string;
    href: string;
  }[];
};

const FooterColumn = ({
  title,
  icon,
  items,
}: FooterColumnProps) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.7,
      }}
    >
      <div className="mb-5 flex items-center gap-2">
        <span className="text-[#789b4c]">{icon}</span>

        <h4 className="font-serif text-sm font-semibold text-[#dce7d5]">
          {title}
        </h4>
      </div>

      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex items-center gap-2 text-sm text-[#7f8f7b] transition-colors duration-300 hover:text-[#b0c982]"
            >
              <FaArrowRight className="text-[8px] text-[#4d713e] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#8eaf5c]" />

              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default Footer;