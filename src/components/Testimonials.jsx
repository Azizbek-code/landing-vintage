import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Homeowner",
      rating: 5,
      text: "Vintage Sparkle Cleaning transformed my home! The team was incredibly professional and friendly. They paid attention to every detail I mentioned and left my house sparkling clean. I couldn't be happier with their service!",
      date: "2 weeks ago"
    },
    {
      name: "Michael Chen",
      location: "Apartment Renter",
      rating: 5,
      text: "I've tried several cleaning services, but Vintage Sparkle is by far the best. They're always on time, thorough, and the quality is consistently excellent. My kitchen and bathroom have never looked better!",
      date: "1 month ago"
    },
    {
      name: "Emily Rodriguez",
      location: "Homeowner",
      rating: 5,
      text: "The deep cleaning service was absolutely amazing! They cleaned areas I didn't even think possible. The team was punctual, professional, and incredibly detail-oriented. Worth every penny!",
      date: "3 weeks ago"
    },
    {
      name: "David Thompson",
      location: "Apartment Renter",
      rating: 5,
      text: "Outstanding service from start to finish. The team is reliable, friendly, and does an exceptional job. My apartment feels brand new after each visit. Highly recommend Vintage Sparkle Cleaning!",
      date: "2 months ago"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className="text-yellow-400 text-xl">
        {i < rating ? "★" : "☆"}
      </span>
    ));
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what homeowners and renters 
            are saying about our exceptional cleaning services.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="flex items-center space-x-1">
                  {renderStars(testimonial.rating)}
                </div>
                <span className="ml-auto text-sm text-gray-500">
                  {testimonial.date}
                </span>
              </div>
              
              <blockquote className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </blockquote>
              
              <div className="flex items-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-teal-600 font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="bg-teal-600 text-white rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Join Our Satisfied Customers
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Experience the same exceptional service that our customers love. 
              Your home deserves the Vintage Sparkle treatment!
            </p>
            <a 
              href="tel:+1-555-0123" 
              className="bg-white text-teal-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-full transition-colors duration-300 inline-block"
            >
              Call: (555) 012-3456
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
