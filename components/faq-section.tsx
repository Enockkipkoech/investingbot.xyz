"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "What is CFD trading?",
    answer:
      "CFD (Contract for Difference) trading allows you to speculate on price movements of financial instruments without owning the underlying asset. It offers flexibility and the ability to profit from both rising and falling markets.",
  },
  {
    question: "How does the AI algorithm work?",
    answer:
      "Our AI uses advanced machine learning models trained on historical market data, news sentiment, technical indicators, and real-time market conditions to identify trading opportunities and execute strategies automatically.",
  },
  {
    question: "Is my investment secure?",
    answer:
      "Yes, we use bank-level encryption, secure servers, and work with regulated brokers. Your funds are kept in segregated accounts and we comply with all financial regulations.",
  },
  {
    question: "Can I start with a small investment?",
    answer:
      "Our Starter plan allows you to begin with minimal capital. You can scale up as you gain confidence and see results.",
  },
  {
    question: "What markets can I trade?",
    answer:
      "InvestigBot supports trading across forex, stocks, commodities, indices, and cryptocurrencies, giving you access to diverse market opportunities.",
  },
  {
    question: "How do I withdraw my profits?",
    answer:
      "Withdrawals are processed within 24-48 hours through various payment methods including bank transfer, credit/debit cards, and e-wallets.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100">
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Questions</span>
          </h2>
          <p className="text-xl text-slate-400 text-balance">Everything you need to know about InvestigBot</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="rounded-xl bg-slate-900/50 border border-blue-500/20 overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-900/70 transition-colors"
              >
                <span className="font-semibold text-slate-100 pr-4">{faq.question}</span>
                <ChevronDown
                  className={`text-blue-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  size={20}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-slate-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
