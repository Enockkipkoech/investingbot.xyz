import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    price: "99",
    description: "Perfect for beginners",
    features: [
      "Basic AI trading algorithms",
      "Up to 5 active trades",
      "Real-time market data",
      "Email support",
      "Mobile app access",
    ],
  },
  {
    name: "Professional",
    price: "299",
    description: "For serious traders",
    features: [
      "Advanced AI algorithms",
      "Unlimited active trades",
      "Priority market data",
      "24/7 priority support",
      "Advanced analytics",
      "Custom trading strategies",
      "API access",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "999",
    description: "For institutions",
    features: [
      "Enterprise AI solutions",
      "Unlimited everything",
      "Dedicated account manager",
      "Custom integrations",
      "White-label options",
      "SLA guarantees",
      "Training & onboarding",
    ],
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent" />

      <div className="container mx-auto relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100">
            Simple,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Transparent Pricing
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-balance">
            Choose the plan that fits your trading needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border ${
                plan.popular
                  ? "bg-gradient-to-b from-blue-900/30 to-slate-900/50 border-blue-500/50 shadow-xl shadow-blue-500/20"
                  : "bg-slate-900/50 border-blue-500/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-100 mb-2">{plan.name}</h3>
                  <p className="text-slate-400">{plan.description}</p>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    ${plan.price}
                  </span>
                  <span className="text-slate-400">/month</span>
                </div>
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    plan.popular
                      ? "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
                      : "bg-slate-800 hover:bg-slate-700 text-slate-100"
                  }`}
                  size="lg"
                >
                  Get Started
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
