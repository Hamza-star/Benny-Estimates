"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="w-full bg-blue-50  py-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-12 items-start">
        {/* Left Side */}
        <div className="flex-1 flex flex-col gap-6 font-serif">
          {/* Heading - split into three lines */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            <span className="whitespace-nowrap">
              Construction <span className="text-[#0163BE]">Estimating</span>
            </span>
            <br />
            <span className="text-[#0163BE] whitespace-nowrap">
              Services
            </span>{" "}
            for Precise
            <br />
            Project Planning
          </h1>
          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
            {[
              "Any Trade or Any Kind of Project",
              "Ensure up to 100% Accuracy",
              "Refund Policy (Risk Free)",
              "No Hidden Charges",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-gray-700">
                <Check size={20} className="text-[#0163BE] fill-[#0163BE]" />
                {feature}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div whileHover={{ x: 5 }} className="mt-10">
            <Button className="bg-[#0163BE] hover:bg-[#014f94] rounded-full text-white flex items-center gap-2 py-4 px-8 text-lg">
              Affordable Estimate (30% off)
              <ArrowRight size={22} />
            </Button>
          </motion.div>

          {/* Images Grid */}
          <div className="grid grid-cols-3 lg:grid-cols-4  mt-6">
            <Image
              src="/hero1.png"
              alt="Project 1"
              width={90}
              height={90}
              className="object-cover"
            />
            <Image
              src="/hero2.png"
              alt="Project 2"
              width={90}
              height={90}
              className="object-cover"
            />
            <Image
              src="/hero3.png"
              alt="Project 3"
              width={90}
              height={90}
              className="object-cover"
            />
          </div>

          {/* Small Highlights under images */}
          <div className="flex flex-row  sm:flex-row gap-15 mb-5  text-gray-700 font-medium">
            <span>No hassle</span>
            <span>24/7 support</span>
            <span>Accurate result</span>
          </div>
        </div>

        {/* Right Side Video */}
        <div className="flex-1 w-full flex items-start">
          <video
            src="/hero-video.mp4"
            autoPlay
            loop
            muted
            className="w-full rounded-lg object-cover shadow-md"
            style={{
              height: "100%", // video stretches to match left content height
              minHeight: "450px", // increase min height for better hero effect
            }}
          />
        </div>
      </div>
    </section>
  );
}
