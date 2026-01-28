import React from 'react';

const Benefits = () => {
  const benefits = [
    {
      title: "Professional & Friendly Team",
      description: "Our cleaning professionals are not only highly skilled but also courteous and respectful of your home and privacy.",
      icon: "😊"
    },
    {
      title: "Punctual & Reliable",
      description: "We arrive on time, every time. Count on us to be there when scheduled and complete the job efficiently.",
      icon: "⏰"
    },
    {
      title: "Attention to Detail",
      description: "Nothing gets missed. Our thorough approach ensures every corner, surface, and hidden space receives proper attention.",
      icon: "🔍"
    },
    {
      title: "Thorough Cleaning Excellence",
      description: "From kitchens to bathrooms and appliances, we deliver comprehensive cleaning that exceeds expectations.",
      icon: "⭐"
    },
    {
      title: "High Customer Satisfaction",
      description: "Our commitment to quality service has earned us consistently positive reviews and loyal repeat customers.",
      icon: "💯"
    },
    {
      title: "Eco-Friendly Products",
      description: "We use safe, environmentally friendly cleaning products that are effective yet gentle on your home and family.",
      icon: "🌿"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Vintage Sparkle Cleaning?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover what makes us the preferred choice for homeowners who demand 
            excellence in cleaning services.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="flex items-start space-x-4 p-6 rounded-xl hover:bg-teal-50 transition-colors duration-300"
            >
              <div className="flex-shrink-0 text-3xl">{benefit.icon}</div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-teal-50 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-teal-700 mb-4">
              Satisfaction Guaranteed
            </h3>
            <p className="text-lg text-gray-700 mb-6">
              We stand behind our work with a 100% satisfaction guarantee. 
              If you're not completely happy with our service, we'll make it right.
            </p>
            <a 
              href="#contact" 
              className="btn-primary inline-block"
            >
              Book Your Cleaning Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
