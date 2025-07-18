import { useState, useRef } from "react";

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Create email content
    const subject = `New Contact Form Submission from ${formData.firstName} ${formData.lastName}`;
    const body = `
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Project Type: ${formData.projectType}
Budget: ${formData.budget || "Not specified"}
Timeline: ${formData.timeline || "Not specified"}

Message:
${formData.message}

---
Sent via Keen Enterprise Contact Form
    `.trim();

    // Create mailto link
    const mailtoLink = `mailto:tnishan110@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    // Open email client
    window.location.href = mailtoLink;

    // Show success message
    setSubmitStatus("success");

    // Reset form after a short delay
    setTimeout(() => {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        projectType: "",
        budget: "",
        timeline: "",
        message: "",
      });
    }, 2000);
  };

  const handleWhatsApp = () => {
    // Create WhatsApp message
    const message = `Hi! I'm interested in your interior design services.

Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Project Type: ${formData.projectType}
Budget: ${formData.budget || "Not specified"}
Timeline: ${formData.timeline || "Not specified"}

Message: ${formData.message}`;

    // Replace with your actual WhatsApp number (with country code, no + sign)
    const whatsappNumber = "9779861858040"; // Update this with your real WhatsApp number
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    // Open WhatsApp
    window.open(whatsappLink, "_blank");

    // Show success message
    setSubmitStatus("success");
  };

  const handleCopyEmail = () => {
    // Create email content for copying
    const emailContent = `To: tnishan110@gmail.com
Subject: New Contact Form Submission from ${formData.firstName} ${
      formData.lastName
    }

Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Project Type: ${formData.projectType}
Budget: ${formData.budget || "Not specified"}
Timeline: ${formData.timeline || "Not specified"}

Message:
${formData.message}

---
Sent via Keen Enterprise Contact Form`;

    // Copy to clipboard
    navigator.clipboard.writeText(emailContent).then(() => {
      setSubmitStatus("copied");
      setTimeout(() => setSubmitStatus(""), 3000);
    });
  };

  const projectTypes = [
    "Residential Interior Design",
    "Commercial Interior Design",
    "Office Space Design",
    "Restaurant/Hospitality Design",
    "Retail Space Design",
    "Consultation Only",
    "Complete Renovation",
    "Other",
  ];

  const budgetRanges = [
    "Under $10,000",
    "$10,000 - $25,000",
    "$25,000 - $50,000",
    "$50,000 - $100,000",
    "$100,000 - $250,000",
    "$250,000+",
    "To be discussed",
  ];

  const timelineOptions = [
    "ASAP",
    "Within 1 month",
    "1-3 months",
    "3-6 months",
    "6-12 months",
    "More than 1 year",
    "Flexible",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-white to-stone-100">
      {/* Hero Section */}
      <div className="relative py-20 lg:py-32 bg-gradient-to-r from-stone-900 via-stone-800 to-emerald-900">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
            Let's Create Something
            <span className="block font-serif italic text-emerald-400">
              Beautiful Together
            </span>
          </h1>
          <p className="text-xl text-stone-200 max-w-3xl mx-auto leading-relaxed">
            Ready to transform your space? We'd love to hear about your vision
            and bring it to life with our expertise in interior design.
          </p>
        </div>
      </div>

      {/* Contact Information & Form Section */}
      <div className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
            {/* Contact Information */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl lg:text-4xl font-light text-stone-900 mb-8">
                  Get In Touch
                </h2>
                <p className="text-lg text-stone-600 leading-relaxed mb-12">
                  Whether you're planning a complete renovation or looking for
                  design consultation, we're here to help turn your vision into
                  reality.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-8">
                {/* Office Location */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-100 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-stone-900 mb-2">
                        Studio Location
                      </h3>
                      <p className="text-stone-600 leading-relaxed">
                        123 Design Avenue
                        <br />
                        Interior District, NY 10001
                        <br />
                        United States
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contact Details */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-100 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-stone-900 mb-2">
                        Contact Information
                      </h3>
                      <div className="space-y-2 text-stone-600">
                        <p>
                          <a
                            href="mailto:tnishan110@gmail.com"
                            className="hover:text-emerald-600 transition-colors"
                          >
                            tnishan110@gmail.com
                          </a>
                        </p>
                        <p>
                          <a
                            href="tel:+1234567890"
                            className="hover:text-emerald-600 transition-colors"
                          >
                            +1 (234) 567-8900
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-100 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-stone-900 mb-2">
                        Business Hours
                      </h3>
                      <div className="space-y-1 text-stone-600">
                        <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                        <p>Saturday: 10:00 AM - 4:00 PM</p>
                        <p>Sunday: By Appointment</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-stone-100">
              <div className="mb-10">
                <h2 className="text-3xl font-light text-stone-900 mb-4">
                  Start Your Project
                </h2>
                <p className="text-stone-600 leading-relaxed">
                  Fill out the form below and we'll get back to you within 24
                  hours to discuss your project.
                </p>
              </div>

              <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-medium text-stone-700 mb-2"
                    >
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-medium text-stone-700 mb-2"
                    >
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-stone-700 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-stone-700 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                      placeholder="+1 (234) 567-8900"
                    />
                  </div>
                </div>

                {/* Project Type */}
                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-medium text-stone-700 mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm font-medium text-stone-700 mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="timeline"
                      className="block text-sm font-medium text-stone-700 mb-2"
                    >
                      Timeline
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    >
                      <option value="">Select timeline</option>
                      {timelineOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-stone-700 mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors resize-vertical"
                    placeholder="Tell us about your project, vision, style preferences, specific requirements, or any questions you have..."
                  />
                </div>

                {/* Submit Buttons */}
                <div className="pt-4 space-y-3">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-medium py-4 px-8 rounded-lg hover:from-emerald-700 hover:to-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    📧 Open Email Client
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white font-medium py-4 px-8 rounded-lg hover:from-green-700 hover:to-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    💬 Send via WhatsApp
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium py-3 px-6 rounded-lg hover:from-blue-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] text-sm"
                  >
                    � Copy Email Content
                  </button>
                </div>

                {/* Status Messages */}
                {submitStatus === "copied" && (
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex">
                      <svg
                        className="w-5 h-5 text-blue-600 mt-0.5 mr-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        />
                      </svg>
                      <div>
                        <h3 className="text-sm font-medium text-blue-800">
                          Email content copied!
                        </h3>
                        <p className="text-sm text-blue-700 mt-1">
                          The email content has been copied to your clipboard.
                          You can now paste it into any email client and send to
                          tnishan110@gmail.com
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {submitStatus === "success" && (
                  <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <div className="flex">
                      <svg
                        className="w-5 h-5 text-emerald-600 mt-0.5 mr-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <div>
                        <h3 className="text-sm font-medium text-emerald-800">
                          Contact method opened!
                        </h3>
                        <p className="text-sm text-emerald-700 mt-1">
                          <strong>For Email:</strong> Your email client opened
                          with a pre-filled message. Please click "Send" in your
                          email app.
                          <br />
                          <strong>For WhatsApp:</strong> WhatsApp opened with
                          your message. Click send to contact us directly.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex">
                      <svg
                        className="w-5 h-5 text-red-600 mt-0.5 mr-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                      <div>
                        <h3 className="text-sm font-medium text-red-800">
                          Message could not be sent
                        </h3>
                        <p className="text-sm text-red-700 mt-1">
                          There was an issue with the email configuration.
                          Please contact us directly at{" "}
                          <a
                            href="mailto:tnishan110@gmail.com"
                            className="underline hover:no-underline"
                          >
                            tnishan110@gmail.com
                          </a>{" "}
                          or call{" "}
                          <a
                            href="tel:+1234567890"
                            className="underline hover:no-underline"
                          >
                            +1 (234) 567-8900
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {submitStatus === "copied" && (
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex">
                      <svg
                        className="w-5 h-5 text-blue-600 mt-0.5 mr-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 12h8M8 16h8M8 8h8"
                        />
                      </svg>
                      <div>
                        <h3 className="text-sm font-medium text-blue-800">
                          Email content copied to clipboard!
                        </h3>
                        <p className="text-sm text-blue-700 mt-1">
                          You can now paste it into your email client.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-stone-50 py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-light text-stone-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              Get answers to common questions about our design process and
              services.
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                question: "What is your design process?",
                answer:
                  "Our design process begins with an in-depth consultation to understand your vision, lifestyle, and requirements. We then create initial concepts, develop detailed plans, coordinate with contractors, and oversee the implementation to ensure your space exceeds expectations.",
              },
              {
                question: "How long does a typical project take?",
                answer:
                  "Project timelines vary depending on scope and complexity. A consultation and design plan typically takes 2-4 weeks, while full renovations can range from 3-6 months. We'll provide a detailed timeline during our initial consultation.",
              },
              {
                question: "Do you work with specific budgets?",
                answer:
                  "Absolutely! We work with a wide range of budgets and will create solutions that maximize value within your financial parameters. During our consultation, we'll discuss your budget and ensure our recommendations align with your investment goals.",
              },
              {
                question:
                  "Do you handle construction and contractor coordination?",
                answer:
                  "Yes, we offer full project management services and work with a network of trusted contractors and suppliers. We can oversee the entire implementation process or work with your preferred contractors.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-sm border border-stone-100"
              >
                <h3 className="text-xl font-medium text-stone-900 mb-4">
                  {faq.question}
                </h3>
                <p className="text-stone-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
