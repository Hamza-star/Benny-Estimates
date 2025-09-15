"use client";

import { motion } from "framer-motion";

const cards = [
  {
    number: "01",
    title: "Our Commitment to Your Success",
    description:
      "We go beyond estimating by offering consulting services to help you negotiate and close deals effectively. Our experienced team can work with you to develop winning strategies, advise you during negotiations, and even join conference calls.",
  },
  {
    number: "02",
    title: "Time-Saving Solutions for Busy Contractors",
    description:
      "Don't let a lack of resources or time hinder your success. Many contractors lose significant money each month due to insufficient construction estimation capabilities. No more spending nights and weekends at the kitchen table trying to estimate projects.",
  },
  {
    number: "03",
    title: "Save Big with Our Monthly Takeoff Package!",
    description:
      "With our reliable construction takeoff services at your fingertips, you can confidently bid on more projects and increase your chances of winning. Imagine the time and money you'll save by outsourcing your estimating needs to our expert team.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const OutrankCompetitors = () => {
  return (
    <section className="py-20 bg-gray-50 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Outrank Your Competitors with Accurate Construction Estimates
          </h2>
          <p className="text-gray-600 max-w-4xl mx-auto text-base">
            Don’t let estimating expenses hold you back. Our cost-effective
            solutions and industry expertise allow you to bid more confidently,
            secure more contracts, and grow your business. Our team of experts
            is ready to assist you in optimizing your bidding process, winning
            more projects, and maximizing your profitability.
          </p>
        </div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.2 }}
        >
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              className="relative bg-[#0163BE] border border-[#0163BE] rounded-lg p-8 cursor-pointer hover:bg-[#0163BE]/90 hover:text-white text-white transition-all shadow-lg"
              variants={cardVariants}
            >
              {/* Top-left number tile */}
              <div className="absolute -top-6 left-6 bg-[#0163BE] text-white w-20 h-20 flex items-center justify-center font-bold text-2xl rounded-lg shadow-md z-10">
                {card.number}
              </div>

              {/* Decorative top-right corner */}
              <div className="absolute top-0 right-0 w-10 h-10 border-t border-r border-[#0163BE] rounded-tr-lg"></div>

              {/* Decorative bottom-left corner */}
              <div className="absolute bottom-0 left-0 w-10 h-10 border-b border-l border-[#0163BE] rounded-bl-lg"></div>

              {/* Card content */}
              <h3 className="font-semibold text-2xl mb-4 mt-6">{card.title}</h3>
              <p className="text-white text-base">{card.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
