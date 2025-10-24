import React, { useState } from "react";

const CommonQuestion = () => {
  const faqs = [
    {
      question: "How can I book a session with a provider?",
      answer:
        "Simply visit the provider’s page and click the 'Book Now' button. You can then select a time slot and confirm your booking.",
    },
    {
      question: "Can I cancel or reschedule my booking?",
      answer:
        "Yes, you can cancel or reschedule your booking up to 24 hours before the session starts through your dashboard.",
    },
    {
      question: "How are providers rated on the platform?",
      answer:
        "Providers are rated based on reviews from learners after each completed session. Ratings help identify top-quality instructors.",
    },
    {
      question: "Do I need to pay before the session starts?",
      answer:
        "Yes, payment is required in advance to confirm your booking. Our secure payment system ensures your transaction is safe.",
    },
    {
      question: "What should I do if I face any issue during the session?",
      answer:
        "If you encounter a problem, you can contact our support team through the Help Center, and we’ll assist you promptly.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Common Questions
      </h2>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl overflow-hidden shadow-sm"
          >
            <button
              onClick={() => toggleQuestion(index)}
              className="w-full text-left px-5 py-4 bg-gray-50 hover:bg-gray-100 flex justify-between items-center"
            >
              <span className="font-medium text-gray-900">{faq.question}</span>
              <span className="text-xl text-gray-500">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {activeIndex === index && (
              <div className="px-5 py-3 bg-white border-t text-gray-700">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommonQuestion;
