import React from "react";

const Services = () => {
  const services = [
    {
      title: "House & Apartment Cleaning",
      description:
        "Comprehensive cleaning solutions for all types of residential spaces. We handle everything from cozy apartments to family homes with equal care and attention to detail.",
      icon: "🏠",
      features: ["Living Areas", "Bedrooms", "Dining Rooms", "Hallways"],
    },
    {
      title: "Deep Cleaning",
      description:
        "Intensive cleaning service that goes beyond regular maintenance. Perfect for spring cleaning, move-in/move-out situations, or when you need a fresh start.",
      icon: "✨",
      features: ["Baseboards", "Light Fixtures", "Vents", "Behind Furniture"],
    },
    {
      title: "Kitchen Cleaning",
      description:
        "Detailed kitchen cleaning including countertops, appliances, cabinets, and floors. We ensure your cooking space is hygienic and sparkling clean.",
      icon: "🍳",
      features: ["Countertops", "Appliances", "Cabinets", "Floors"],
    },
    {
      title: "Bathroom Cleaning",
      description:
        "Thorough bathroom sanitization and cleaning. From tiles to fixtures, we leave no corner untouched, ensuring a pristine and germ-free environment.",
      icon: "🚿",
      features: ["Toilets & Sinks", "Showers & Tubs", "Mirrors", "Floors"],
    },
    {
      title: "Appliance Cleaning",
      description:
        "Specialized cleaning for refrigerators, ovens, microwaves, and other household appliances. We remove grime and buildup to restore efficiency.",
      icon: "🔧",
      features: ["Refrigerator", "Oven", "Microwave", "Dishwasher"],
    },
    {
      title: "General Maintenance",
      description:
        "Regular cleaning maintenance to keep your home consistently clean and comfortable. Scheduled visits to maintain your home's pristine condition.",
      icon: "🧹",
      features: ["Weekly", "Bi-Weekly", "Monthly", "Custom Schedule"],
    },
  ];

  return (
    <section className="py-20 section-gradient">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary-100 rounded-full mb-6">
            <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
            <span className="text-primary-700 font-medium text-sm">
              Our Services
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Professional{" "}
            <span className="gradient-text">Cleaning Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From routine maintenance to deep cleaning, we offer comprehensive
            solutions tailored to your home's unique needs with unmatched
            attention to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="service-card group">
              <div className="relative mb-6 group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-accent-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <div className="text-5xl relative z-10 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary-700 transition-colors duration-300">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>

              <div className="space-y-2">
                <div className="text-sm font-semibold text-primary-600 mb-3">
                  Includes:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <svg
                        className="w-4 h-4 text-primary-500 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-primary-100">
                <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300 flex items-center group">
                  Learn More
                  <svg
                    className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="glass-card p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Don't See What You Need?
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              We offer custom cleaning solutions tailored to your specific
              requirements. Contact us to discuss your unique cleaning needs.
            </p>
            <a href="#contact" className="btn-accent inline-block">
              Get Custom Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
