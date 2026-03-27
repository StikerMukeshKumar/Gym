import { useState } from "react";

function FAQ() {

  const faqs = [
    {
      q: "Do I need experience to join?",
      a: "Absolutely not. We have programs and coaches for every level, from complete beginners to competitive athletes. Everyone starts somewhere."
    },
    {
      q: "What are your operating hours?",
      a: "Pro and Elite members have 24/7 keycard access. Basic members have access from 5 AM to 11 PM, 7 days a week."
    },
    {
      q: "Can I try before I commit?",
      a: "Yes! We offer a 3-day free trial for all new members. Just bring a valid ID and come ready to train."
    },
    {
      q: "Is there a contract required?",
      a: "No contracts, ever. All memberships are month-to-month with no cancellation fees. We believe in earning your loyalty every single month."
    },
    {
      q: "Do you have parking?",
      a: "Yes, free parking is available for all members. We have a 50-space lot directly adjacent to the facility."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section id="faq" className="section dark-section">
      <div className="container">

        <div className="section-header">
          <div className="section-eyebrow">GOT QUESTIONS?</div>
          <h2 className="section-title">FREQUENTLY <span className="accent-text">ASKED</span></h2>
        </div>

        <div className="faq-list">
          {faqs.map((item, index) => (
            <div className="faq-item" key={index}>
              <div className="faq-q" onClick={() => toggleFAQ(index)}>
                {item.q} <span className="faq-arrow">{openIndex === index ? "−" : "+"}</span>
              </div>
              {openIndex === index && (
                <div className="faq-a">{item.a}</div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default FAQ;