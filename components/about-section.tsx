import { CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  "Advanced AI algorithms for market prediction",
  "Real-time market analysis and insights",
  "Automated trading with custom strategies",
  "Comprehensive risk management tools",
  "Multi-asset portfolio diversification",
  "24/7 customer support and guidance",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-100 text-balance">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                InvestigBot
              </span>
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              InvestigBot is a cutting-edge trading platform that combines artificial intelligence with financial
              expertise to help traders maximize their potential in CFD markets.
            </p>
            <p className="text-lg text-slate-400 leading-relaxed">
              Our mission is to democratize access to sophisticated trading tools, making institutional-grade technology
              available to traders of all levels.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                  <span className="text-slate-300">{benefit}</span>
                </div>
              ))}
            </div>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
            >
              Learn More About Us
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-cyan-600/20 rounded-2xl blur-3xl" />
            <div className="relative rounded-2xl overflow-hidden border border-blue-500/20">
              <img src="/futuristic-ai-trading-dashboard-holographic-displa.jpg" alt="Trading Dashboard" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
