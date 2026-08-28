"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaArrowDown,
  FaArrowRight,
  FaBookOpen,
  FaFlask,
  FaPenNib,
  FaQuoteLeft,
  FaGraduationCap,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-[#07110b] text-[#edf4df]">
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      {/* Soft bamboo-green glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.25, 0.35, 0.25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#315d3b]/30 blur-[120px]"
      />

      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#789b4c]/15 blur-[130px]"
      />

      {/* Subtle vertical bamboo lines */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
        <div className="absolute left-[8%] top-0 h-full w-px bg-[#a4c26d]" />
        <div className="absolute left-[18%] top-0 h-full w-px bg-[#a4c26d]" />
        <div className="absolute right-[15%] top-0 h-full w-px bg-[#a4c26d]" />
        <div className="absolute right-[7%] top-0 h-full w-px bg-[#a4c26d]" />
      </div>

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

          {/* =================================================
              LEFT CONTENT
          ================================================== */}

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="order-2 text-center lg:order-1 lg:text-left"
          >
            {/* Small introduction label */}
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: 20,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.7,
                    ease: "easeOut",
                  },
                },
              }}
              className="mb-6 flex items-center justify-center gap-3 lg:justify-start"
            >
              <span className="h-px w-10 bg-[#789b4c]" />

              <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#91ad69]">
                বাংলা ভাষা ও সাহিত্য
              </span>

              <span className="h-px w-10 bg-[#789b4c] lg:hidden" />
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={{
                hidden: {
                  opacity: 0,
                  y: 30,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              className="font-serif text-4xl font-semibold leading-[1.2] tracking-tight text-[#f0f5e9] sm:text-5xl md:text-6xl lg:text-[4.3rem]"
            >
              মুহাম্মদ
              <br />

              <span className="text-[#91ad69]">
                আমিনুল ইসলাম
              </span>
            </motion.h1>

            {/* Designation */}
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  x: -20,
                },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: {
                    duration: 0.7,
                  },
                },
              }}
              className="mt-5 flex items-center justify-center gap-3 lg:justify-start"
            >
              <FaGraduationCap className="text-[#789b4c]" />

              <p className="text-base font-medium text-[#b4c0af] sm:text-lg">
                সহকারী অধ্যাপক, বাংলা
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={{
                hidden: {
                  opacity: 0,
                  y: 20,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.7,
                  },
                },
              }}
              className="mx-auto mt-7 max-w-2xl text-[15px] leading-8 text-[#99a697] sm:text-base lg:mx-0 lg:max-w-xl"
            >
              শিক্ষকতা, পাঠ, গবেষণা ও লেখালেখির মধ্য দিয়ে বাংলা ভাষা ও
              সাহিত্যের সঙ্গে এক দীর্ঘ যাত্রা।
            </motion.p>

            {/* =================================================
                ACTION BUTTONS
            ================================================== */}

            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  y: 20,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.7,
                  },
                },
              }}
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Link
                href="/literature"
                className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#5c7e43] bg-[#315d3b] px-6 py-3.5 text-sm font-medium text-[#f1f6e9] shadow-[0_8px_25px_rgba(0,0,0,0.25)] transition-all duration-300 hover:border-[#91ad69] hover:bg-[#3b7048] hover:shadow-[0_10px_30px_rgba(49,93,59,0.3)] sm:w-auto"
              >
                <FaPenNib className="text-xs text-[#b1cc7b]" />

                <span>আমার লেখা পড়ুন</span>

                <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/about"
                className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#304b36] bg-[#0d1b11]/80 px-6 py-3.5 text-sm font-medium text-[#c4cec0] transition-all duration-300 hover:border-[#557644] hover:bg-[#15291a] hover:text-[#edf4df] sm:w-auto"
              >
                <FaBookOpen className="text-xs text-[#789b4c]" />

                <span>আমার পরিচয়</span>
              </Link>
            </motion.div>

            {/* =================================================
                MINI STATS / IDENTITY
            ================================================== */}

            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                },
                visible: {
                  opacity: 1,
                  transition: {
                    duration: 1,
                  },
                },
              }}
              className="mt-12 flex items-center justify-center gap-6 lg:justify-start"
            >
              <div className="flex items-center gap-2 text-xs text-[#7f8e7c]">
                <FaBookOpen className="text-[#789b4c]" />
                <span>শিক্ষক</span>
              </div>

              <span className="h-4 w-px bg-[#304b36]" />

              <div className="flex items-center gap-2 text-xs text-[#7f8e7c]">
                <FaPenNib className="text-[#789b4c]" />
                <span>লেখক</span>
              </div>

              <span className="h-4 w-px bg-[#304b36]" />

              <div className="flex items-center gap-2 text-xs text-[#7f8e7c]">
                <FaFlask className="text-[#789b4c]" />
                <span>গবেষক</span>
              </div>
            </motion.div>
          </motion.div>

          {/* =================================================
              RIGHT IMAGE
          ================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-1 flex justify-center lg:order-2"
          >
            <div className="relative">

              {/* Outer bamboo ring */}
              <motion.div
                animate={{
                  rotate: [0, 2, 0, -2, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-5 rounded-[2.5rem] border border-[#355f3d]/50"
              />

              {/* Bamboo nodes around image */}
              <span className="absolute -left-7 top-1/4 h-3 w-3 rounded-full border border-[#6f9148] bg-[#315d3b]" />
              <span className="absolute -right-7 top-2/3 h-3 w-3 rounded-full border border-[#6f9148] bg-[#315d3b]" />

              {/* Image container */}
              <motion.div
                whileHover={{
                  y: -8,
                  rotate: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 15,
                }}
                className="relative h-[23rem] w-[18rem] overflow-hidden rounded-[2rem] border border-[#527542] bg-[#14291a] p-2 shadow-[0_25px_70px_rgba(0,0,0,0.5)] sm:h-[29rem] sm:w-[23rem] md:h-[32rem] md:w-[25rem]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/Hero.jpeg"
                    alt="মুহাম্মদ আমিনুল ইসলাম"
                    fill
                    priority
                    sizes="(max-width: 640px) 288px, (max-width: 1024px) 400px, 500px"
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07110b]/70 via-transparent to-transparent" />

                  {/* Image caption */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#a4c26d]" />

                      <span className="text-xs tracking-wide text-[#dbe7cf]">
                        শিক্ষক • লেখক • গবেষক
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating quote */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-8 -left-5 hidden max-w-[14rem] rounded-2xl border border-[#304b36] bg-[#0c1b11]/95 p-4 shadow-[0_15px_40px_rgba(0,0,0,0.4)] backdrop-blur-md sm:block lg:-left-16"
              >
                <FaQuoteLeft className="mb-2 text-xs text-[#789b4c]" />

                <p className="font-serif text-sm leading-6 text-[#c9d4c5]">
                  সাহিত্য মানুষের মন ও সমাজকে বোঝার এক অনন্য মাধ্যম।
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          SCROLL INDICATOR
      ====================================================== */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1.8,
          duration: 1,
        }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#60735e] sm:flex"
      >
        <span className="text-[9px] uppercase tracking-[0.3em]">
          Explore
        </span>

        <motion.div
          animate={{
            y: [0, 5, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <FaArrowDown className="text-xs" />
        </motion.div>
      </motion.div>

      {/* Bottom bamboo line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#315d3b] to-transparent" />
    </section>
  );
};

export default Hero;