"use client";

import Image from "next/image";

export default function ActionCTA() {
  return (
    <div className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/pattern.png"
          alt="Construction site background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 " />{" "}
        {/* Dark overlay for readability */}
      </div>

      <div className="relative max-w-6xl mx-auto font-serif grid grid-cols-1 md:grid-cols-2 items-center gap-12 text-center md:text-left">
        {/* LEFT TEXT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Worried About Managing Bids
          </h2>

          <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed">
            Construct Estimates is working closely with Bidding Platforms to
            keep our clients Updated for all of the Projects Coming up in their
            Areas. Contact us to make your Bidding problems solved with our
          </p>
        </div>

        {/* RIGHT CTA */}
        <div className="flex justify-center md:justify-end">
          <a
            href="#"
            className="inline-flex items-center bg-white text-[#0163BE] hover:bg-[#0163BE]  font-normal hover:text-white  py-2 px-16 rounded-4xl transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Big Management Servces
            <span className="ml-2 text-xl">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
