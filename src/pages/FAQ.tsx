import React from "react";

const FAQ = () => {
  const faqs = [
    ["How long does shipping take?", "2–5 business days inside Egypt."],
    ["Do you offer returns?", "Yes, returns are accepted within 7 days."],
    ["Do you offer cash on delivery?", "Yes, available in all cities."],
    ["How do I contact support?", "Email us at reaperxx548@gmail.com."],
  ];

  return (
    <div className="pt-20 min-h-screen max-w-3xl mx-auto px-6 text-reaper-bone">

      <h1 className="text-4xl font-serif font-bold text-reaper-gold mb-10">FAQ</h1>

      {faqs.map(([q, a]) => (
        <div key={q} className="mb-6">
          <h3 className="text-xl text-reaper-gold font-semibold">{q}</h3>
          <p className="text-reaper-bone/80 mt-1">{a}</p>
        </div>
      ))}

    </div>
  );
};

export default FAQ;
