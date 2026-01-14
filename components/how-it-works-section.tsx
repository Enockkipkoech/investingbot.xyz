import { UserPlus, Settings, TrendingUp, Award } from "lucide-react"

const steps = [
  {
    icon: UserPlus,
    title: "Create Account",
    description: "Sign up in minutes and verify your identity to get started with our platform.",
    step: "01",
  },
  {
    icon: Settings,
    title: "Configure Strategy",
    description: "Set your trading preferences, risk tolerance, and investment goals.",
    step: "02",
  },
  {
    icon: TrendingUp,
    title: "AI Takes Over",
    description: "Our AI analyzes markets 24/7 and executes trades based on your strategy.",
    step: "03",
  },
  {
    icon: Award,
    title: "Track & Optimize",
    description: "Monitor performance and refine your approach with detailed analytics.",
    step: "04",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950 to-transparent" />

      <div className="container mx-auto relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100">
            How{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">It Works</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-balance">
            Get started with InvestigBot in four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent -translate-x-8" />
              )}
              <div className="text-center space-y-4">
                <div className="relative inline-block">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center mx-auto">
                    <step.icon className="text-white" size={48} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-slate-900 border-2 border-blue-500 flex items-center justify-center">
                    <span className="text-blue-400 font-bold text-sm">{step.step}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-100">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
