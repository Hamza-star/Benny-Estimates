"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export const ConstructionCTA = () => {
  return (
    <section className="relative overflow-visible px-6 lg:px-32 pt-24 lg:pt-28">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-[400px] -z-10">
        <Image
          src="/pattern.png"
          alt="Background Pattern"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="max-w-8xl mx-auto flex flex-col lg:flex-row items-start gap-12 lg:gap-24">
        {/* Left side: text */}
        <motion.div
          className="flex-1 max-w-2xl lg:mr-12"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-3xl font-bold text-white font-serif mb-4 lg:-mt-19">
            Let's Discuss Your Construction Estimating Needs
          </h2>
          <p className="text-gray-100 text-lg mb-6 font-serif">
            Ready to experience the difference with Construct Estimates? Take
            the next step towards accurate construction estimates and successful
            projects. Contact us today to request a quote with 30% off tailored
            to your specific needs. Our friendly team is here to answer your
            questions, provide guidance, and offer solutions that propel your
            construction endeavors forward.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-2 font-serif inline-flex items-center gap-3 bg-white text-[#0163BE] border border-[#0163BE] px-6 py-3 rounded-full shadow-lg hover:bg-[#f0f0f0] transition"
          >
            Request Your Discounted Estimate & Save 30%
            <ArrowRight className="w-6 h-6" />
          </motion.button>
        </motion.div>

        {/* Right side: image */}
        <motion.div
          className="flex-1 max-w-xl relative mt-0 lg:-mt-43"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Image
            src="/image.png"
            alt="Construction Professional"
            width={420}
            height={400}
            className="w-full h-[350px] lg:h-[460px] object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
};
