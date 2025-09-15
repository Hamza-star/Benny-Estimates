"use client";

import Image from "next/image";

export default function BrandsSection() {
  const brands = [
    { src: "/brand1.png", alt: "Brand 1" },
    { src: "/brand2.svg", alt: "Brand 2" },
    { src: "/brand3.png", alt: "Brand 3" },
    { src: "/brand4.gif", alt: "Brand 4" },
    { src: "/brand5.png", alt: "Brand 5" },
  ];

  return (
    <section className="w-full py-16">
      <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center gap-4">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold font-serif">
          Worked For{" "}
          <span className="text-[#0163BE]">Top Construction Brands</span>
        </h2>

        {/* Brand Images */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-10 items-center">
          {brands.map((brand, idx) => (
            <div
              key={idx}
              className="filter grayscale hover:grayscale-0 transition duration-300 ease-in-out"
            >
              <Image
                src={brand.src}
                alt={brand.alt}
                width={170}
                height={60}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
