
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, 
  UtensilsCrossed, Star
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const dishes = [
  {
    name: "The Golden Harvest",
    category: "CHEF'S SIGNATURE",
    price: "₹ 649",
    description: "A beautiful composition of seasonal ingredients and delicate flavours.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000&q=90",
  },
  {
    name: "Truffle Garden Pasta",
    category: "HOUSE SPECIAL",
    price: "₹ 579",
    description: "Handcrafted pasta with a rich, aromatic and creamy finish.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1000&q=90",
  },
  {
    name: "The Artisan Plate",
    category: "SIGNATURE CREATION",
    price: "₹ 729",
    description: "An elegant plate celebrating textures, colours and exceptional taste.",
    image: "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?w=1000&q=90",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="overflow-hidden">

        {/* HERO SECTION */}
        <section className="relative min-h-[690px] overflow-hidden lg:min-h-[790px]">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=2000&q=95"
              alt="Elegant restaurant interior"
              fill
              priority
              sizes="100vw"
              className="object-contain p-3 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/55" />
          </div>

          <div className="relative mx-auto flex min-h-[690px] max-w-[1440px] items-center px-6 py-24 lg:min-h-[790px] lg:px-20">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                visible: {
                  transition: { staggerChildren: 0.18 },
                },
              }}
              className="max-w-[720px] text-white"
            >
              <motion.div variants={reveal} className="mb-8 flex items-center gap-3">
                <span className="h-px w-12 bg-[#d4b36e]" />
                <span className="text-xs font-semibold tracking-[5px] text-[#e2c78f]">
                  THE ART OF FINE DINING
                </span>
              </motion.div>

              <motion.h1
                variants={reveal}
                className="font-display text-5xl leading-[1.12] sm:text-6xl md:text-7xl lg:text-[88px]"
              >
                Where Every
                <br />
                Meal Becomes
                <br />
                <span className="italic text-[#d9bb7b]">A Memory.</span>
              </motion.h1>

              <motion.p
                variants={reveal}
                className="mt-8 max-w-lg text-sm leading-8 text-white/75 md:text-base"
              >
                Discover the beauty of exceptional cuisine, thoughtful
                craftsmanship and moments worth savouring.
              </motion.p>

              <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/menu"
                  className="gold-button inline-flex items-center gap-3 px-8 py-4 text-xs font-semibold tracking-widest"
                >
                  EXPLORE OUR MENU <ArrowRight size={16} />
                </Link>

                <Link
                  href="/reservations"
                  className="inline-flex items-center gap-3 border border-white/60 px-8 py-4 text-xs font-semibold tracking-widest transition hover:bg-white hover:text-black"
                >
                  RESERVE YOUR TABLE
                </Link>
              </motion.div>

              <motion.div variants={reveal} className="mt-16 flex flex-wrap gap-8 text-xs text-white/75">
                <span className="flex items-center gap-2">
                  <UtensilsCrossed size={16} className="text-[#d9bb7b]" />
                  Exceptional Cuisine
                </span>
                <span className="flex items-center gap-2">
                  <Star size={16} className="text-[#d9bb7b]" />
                  Thoughtful Hospitality
                </span>
              </motion.div>
            </motion.div>
          </div>

          <div className="absolute bottom-10 right-10 hidden rotate-180 text-[10px] tracking-[5px] text-white/60 [writing-mode:vertical-rl] lg:block">
            SCROLL TO DISCOVER
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="section-padding">
          <div className="mx-auto grid max-w-[1250px] items-center gap-16 lg:grid-cols-2 lg:gap-24">

            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="image-hover overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=95"
                  alt="Beautifully presented fine dining dish"
                  width={1000}
                  height={1150}
                  className="h-[450px] w-full object-cover md:h-[590px]"
                />
              </div>

              <div className="absolute -bottom-8 -right-3 border border-[#bd9957] bg-main p-6 md:-right-8 md:p-9">
                <p className="font-display text-4xl text-gold">01</p>
                <p className="mt-2 text-[10px] tracking-[3px] text-muted">
                  A NEW WAY TO DINE
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xs font-semibold tracking-[4px] text-gold">
                OUR PHILOSOPHY
              </p>

              <h2 className="mt-6 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
                More Than Food.
                <br />
                <span className="italic text-gold">An Experience.</span>
              </h2>

              <p className="mt-8 text-sm leading-8 text-muted">
                At Pots & Kettles, we believe the finest dining experiences
                begin with passion. From carefully selected ingredients
                to thoughtfully crafted plates, every detail matters.
              </p>

              <p className="mt-5 text-sm leading-8 text-muted">
                A place where good food meets beautiful moments,
                and every visit becomes a story worth remembering.
              </p>

              <Link
                href="/about"
                className="mt-9 inline-flex items-center gap-3 border-b border-[#bd9957] pb-3 text-xs font-semibold tracking-widest text-gold"
              >
                DISCOVER OUR STORY <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* SIGNATURE MENU */}
        <section className="section-padding bg-surface">
          <div className="mx-auto max-w-[1320px]">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16 text-center"
            >
              <p className="text-xs font-semibold tracking-[4px] text-gold">
                A TASTE OF EXCELLENCE
              </p>
              <h2 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl">
                Our Signature Creations
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted">
                Discover a selection of dishes thoughtfully created
                to delight every sense.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {dishes.map((dish, index) => (
                <motion.article
                  key={dish.name}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="group overflow-hidden border border-main bg-main"
                >
                  <div className="image-hover relative h-[270px] overflow-hidden bg-[#f1ede4]">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-3 transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-5 top-5 bg-main px-4 py-2 text-[9px] font-semibold tracking-[2px] text-gold">
                      {dish.category}
                    </span>
                  </div>

                  <div className="p-7">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-2xl">{dish.name}</h3>
                      <span className="whitespace-nowrap text-sm font-semibold text-gold">
                        {dish.price}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-muted">
                      {dish.description}
                    </p>

                    <Link
                      href="/menu"
                      className="mt-7 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-gold"
                    >
                      DISCOVER MORE <ArrowRight size={15} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/menu"
                className="outline-button inline-flex items-center gap-3 px-9 py-4 text-xs font-semibold tracking-widest"
              >
                VIEW FULL MENU <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* DINING EXPERIENCE */}
        <section className="relative overflow-hidden bg-[#25221c] text-white">
          <div className="grid lg:grid-cols-2">
            <div className="flex items-center px-8 py-20 md:px-16 lg:px-20">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[4px] text-[#d9bb7b]">
                  THE PERFECT SETTING
                </p>

                <h2 className="mt-7 font-display text-5xl leading-tight md:text-6xl">
                  An Atmosphere
                  <br />
                  <span className="italic text-[#d9bb7b]">To Remember.</span>
                </h2>

                <p className="mt-7 text-sm leading-8 text-white/65">
                  Thoughtful spaces, warm hospitality and exceptional
                  flavours come together to create a dining experience
                  that feels truly special.
                </p>

                <Link
                  href="/reservations"
                  className="mt-10 inline-flex items-center gap-3 border border-[#d9bb7b] px-8 py-4 text-xs tracking-widest text-[#d9bb7b] transition hover:bg-[#d9bb7b] hover:text-black"
                >
                  PLAN YOUR VISIT <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="relative min-h-[400px] lg:min-h-[620px]">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=95"
                alt="Elegant restaurant dining experience"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-3 transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </section>

        {/* RESERVATION CTA */}
        <section className="section-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-[4px] text-gold">
              YOUR TABLE AWAITS
            </p>

            <h2 className="mt-6 font-display text-5xl leading-tight sm:text-6xl md:text-7xl">
              Make Every
              <br />
              Moment <span className="italic text-gold">Special.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-muted">
              Whether it is an intimate dinner or a special celebration,
              we look forward to welcoming you.
            </p>

            <Link
              href="/reservations"
              className="gold-button mt-9 inline-flex items-center gap-3 px-10 py-5 text-xs font-semibold tracking-[2px]"
            >
              RESERVE YOUR EXPERIENCE <ArrowRight size={17} />
            </Link>
          </motion.div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
