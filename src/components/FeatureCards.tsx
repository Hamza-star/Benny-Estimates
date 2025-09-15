"use client";

const features = [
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
      "Don’t let a lack of resources or time hinder your success. Many contractors lose significant money each month due to insufficient construction estimation capabilities. No more spending nights and weekends at the kitchen table trying to estimate projects.",
  },
  {
    number: "03",
    title: "Save Big with Our Monthly Takeoff Package!",
    description:
      "With our reliable construction takeoff services at your fingertips, you can confidently bid on more projects and increase your chances of winning. Imagine the time and money you’ll save by outsourcing your estimating needs to our expert team.",
  },
];

export default function FeatureCards() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24 text-center font-serif">
      {/* Heading */}
      <h2 className="text-3xl lg:text-4xl font-bold mb-4">
        Outrank Your Competitors with <br />
        Accurate <span className="text-[#0163BE]">Construction Estimates</span>
      </h2>
      <p className="text-gray-600 max-w-3xl mx-auto mb-12 font-sans">
        Don’t let estimating expenses hold you back. Our cost-effective
        solutions and industry expertise allow you to bid more confidently,
        secure more contracts, and grow your business. Our team of experts is
        ready to assist you in optimizing your bidding process, winning more
        projects, and maximizing your profitability.
      </p>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group rounded-lg p-8 text-left border border-gray-200 transition-all duration-300 bg-white text-gray-900 hover:bg-[#0163BE] hover:text-white hover:shadow-lg"
          >
            {/* Number */}
            <div className="text-2xl font-bold mb-4 text-[#0163BE] group-hover:text-white transition-colors duration-300">
              {feature.number}
            </div>
            {/* Title */}
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            {/* Description */}
            <p className="text-sm leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
