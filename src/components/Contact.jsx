import React from "react";

const Contact = () => {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    service: "general",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nService: ${formData.service}\nMessage: ${formData.message}`,
    );
    window.open(`https://wa.me/15550123456?text=${message}`, "_blank");
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-b from-white to-primary-50/20"
    >
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent-100 rounded-full mb-6">
            <span className="w-2 h-2 bg-accent-500 rounded-full mr-2 animate-pulse"></span>
            <span className="text-accent-700 font-medium text-sm">
              Get In Touch
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get Your <span className="gradient-text">Free Quote</span> Today
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to experience the Vintage Sparkle difference? Contact us for a
            free, no-obligation quote tailored to your cleaning needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="glass-card p-8 h-full">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Contact Information
              </h3>

              <div className="space-y-8">
                <div className="benefit-item group">
                  <div className="text-3xl">📞</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">
                      Phone
                    </h4>
                    <a
                      href="tel:+1-555-0123"
                      className="text-primary-600 hover:text-primary-700 font-bold text-xl mb-2 inline-block"
                    >
                      (555) 012-3456
                    </a>
                    <p className="text-sm text-gray-600">
                      Mon-Fri: 8AM-6PM, Sat: 9AM-4PM
                    </p>
                  </div>
                </div>

                <div className="benefit-item group">
                  <div className="text-3xl">💬</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">
                      WhatsApp
                    </h4>
                    <a
                      href="https://wa.me/15550123456"
                      className="text-primary-600 hover:text-primary-700 font-bold text-xl mb-2 inline-block"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Message on WhatsApp
                    </a>
                    <p className="text-sm text-gray-600">
                      Quick responses available
                    </p>
                  </div>
                </div>

                <div className="benefit-item group">
                  <div className="text-3xl">✉️</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">
                      Email
                    </h4>
                    <a
                      href="mailto:cleaningvintageinfo@gmail.com"
                      className="text-primary-600 hover:text-primary-700 font-bold text-xl mb-2 inline-block"
                    >
                      cleaningvintageinfo@gmail.com
                    </a>
                    <p className="text-sm text-gray-600">
                      We respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="benefit-item group">
                  <div className="text-3xl">📍</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2 text-lg">
                      Service Area
                    </h4>
                    <p className="text-gray-700 mb-3">
                      Serving local residential areas with professional cleaning
                      services
                    </p>
                    <a
                      href="https://maps.app.goo.gl/tia3uBfypE4hXknR7"
                      className="text-primary-600 hover:text-primary-700 font-semibold inline-flex items-center"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      View on Map
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl text-white">
                <h4 className="font-bold text-xl mb-3">Emergency Cleaning?</h4>
                <p className="mb-4 opacity-90">
                  Need urgent cleaning services? Call us directly for same-day
                  availability.
                </p>
                <a
                  href="tel:+1-555-0123"
                  className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-xl transition-all duration-300 inline-block"
                >
                  Call Now for Emergency Service
                </a>
              </div>
            </div>
          </div>

          <div>
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Request a Free Quote
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-gray-700 mb-3"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="contact-input"
                    placeholder="John Smith"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-3"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="contact-input"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-gray-700 mb-3"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="contact-input"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-gray-700 mb-3"
                  >
                    Service Type *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="contact-input"
                  >
                    <option value="general">General Cleaning</option>
                    <option value="deep">Deep Cleaning</option>
                    <option value="kitchen">Kitchen Cleaning</option>
                    <option value="bathroom">Bathroom Cleaning</option>
                    <option value="appliance">Appliance Cleaning</option>
                    <option value="move">Move-In/Move-Out</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-700 mb-3"
                  >
                    Tell us about your cleaning needs
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="contact-input resize-none"
                    placeholder="Describe your home and cleaning requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary text-center group"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    Send Quote Request
                  </span>
                </button>
              </form>

              <p className="text-sm text-gray-500 text-center mt-6">
                We'll contact you within 24 hours with your free quote
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <div className="glass-card p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Visit Our Location
                </h3>
                <p className="text-lg text-gray-600 mb-6">
                  Find us at our convenient location. We're proud to serve our
                  local community with exceptional cleaning services.
                </p>
                <a
                  href="https://maps.app.goo.gl/tia3uBfypE4hXknR7"
                  className="btn-primary inline-block group"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="relative z-10 flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Get Directions
                  </span>
                </a>
              </div>
              <div className="h-80 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl flex items-center justify-center border-2 border-primary-200">
                <div className="text-center">
                  <div className="text-6xl mb-4">🗺️</div>
                  <p className="text-gray-700 font-medium">Interactive Map</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Click to view our location
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
