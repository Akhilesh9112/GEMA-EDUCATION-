import { useState } from "react";

export default function FAQ() {

  const faqs = [
    {
      question: "Is this workshop for beginners?",
      answer: "Yes, absolutely."
    },
    {
      question: "Will I get a certificate?",
      answer: "Yes, after completion."
    },
    {
      question: "Are classes live?",
      answer: "Live sessions with recordings."
    }
  ];

  const [open, setOpen] = useState(null);

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-3xl font-bold mb-8">
          FAQs
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border mb-4 rounded-lg"
          >
            <button
              className="w-full text-left p-4 font-semibold"
              onClick={() =>
                setOpen(open === index ? null : index)
              }
            >
              {faq.question}
            </button>

            {open === index && (
              <div className="p-4 bg-gray-100">
                {faq.answer}
              </div>
            )}
          </div>
        ))}

      </div>
    </section>
  );
}