import { Brain, LineChart, Shield, Zap, Target, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Analysis",
    description:
      "Advanced machine learning algorithms analyze market patterns and predict trends with exceptional accuracy.",
  },
  {
    icon: LineChart,
    title: "Real-Time Data",
    description: "Access live market data and instant insights to make informed trading decisions at the right moment.",
  },
  {
    icon: Shield,
    title: "Secure Platform",
    description: "Bank-level encryption and security protocols keep your investments and data completely protected.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Execute trades in milliseconds with our high-performance infrastructure and optimized algorithms.",
  },
  {
    icon: Target,
    title: "Precision Trading",
    description: "Set custom parameters and let our AI execute trades with pinpoint accuracy based on your strategy.",
  },
  {
    icon: TrendingUp,
    title: "Portfolio Growth",
    description: "Track your performance with detailed analytics and insights to maximize your returns over time.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent" />

      <div className="container mx-auto relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100">
            Powerful Features for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Smart Trading
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-balance">
            Everything you need to succeed in modern financial markets
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-slate-900/50 border border-blue-500/20 hover:border-blue-500/50 transition-all hover:transform hover:scale-105"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-shadow">
                <feature.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
