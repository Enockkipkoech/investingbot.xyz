import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Shield, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm">
            <Zap size={16} className="text-blue-400" />
            <span>Advanced AI-Powered Trading</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-balance">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400">
              Advanced CFD Trading
            </span>
            <br />
            <span className="text-slate-100">Maximize Financial Potential</span>
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-balance leading-relaxed">
            Harness the power of artificial intelligence to make smarter trading decisions. Our advanced algorithms
            analyze market trends in real-time to give you the competitive edge.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-lg px-8"
            >
              Start Trading Now
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-blue-500/50 text-blue-300 hover:bg-blue-500/10 text-lg px-8 bg-transparent"
            >
              Watch Demo
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-slate-900/50 border border-blue-500/20">
              <TrendingUp className="text-blue-400" size={32} />
              <h3 className="text-2xl font-bold text-slate-100">98.7%</h3>
              <p className="text-slate-400 text-sm">Accuracy Rate</p>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-slate-900/50 border border-blue-500/20">
              <Shield className="text-cyan-400" size={32} />
              <h3 className="text-2xl font-bold text-slate-100">100%</h3>
              <p className="text-slate-400 text-sm">Secure Trading</p>
            </div>
            <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-slate-900/50 border border-blue-500/20">
              <Zap className="text-blue-400" size={32} />
              <h3 className="text-2xl font-bold text-slate-100">24/7</h3>
              <p className="text-slate-400 text-sm">Market Analysis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
