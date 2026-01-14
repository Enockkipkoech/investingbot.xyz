import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Day Trader",
    rating: 5,
    comment:
      "InvestigBot has completely transformed my trading strategy. The AI insights are incredibly accurate and have helped me make more informed decisions.",
    avatar: "/professional-woman-trader.jpg",
  },
  {
    name: "Michael Chen",
    role: "Investment Analyst",
    rating: 5,
    comment:
      "The advanced analytics and real-time data have given me a significant edge in the market. Highly recommended for serious traders.",
    avatar: "/professional-asian-man-analyst.jpg",
  },
  {
    name: "Emily Roberts",
    role: "Portfolio Manager",
    rating: 5,
    comment:
      "Outstanding platform! The automated trading features have saved me countless hours while improving my returns.",
    avatar: "/professional-woman-manager.png",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100">
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Traders Say
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto text-balance">
            Join thousands of satisfied traders who trust InvestigBot
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="p-8 rounded-2xl bg-slate-900/50 border border-blue-500/20 space-y-6">
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="fill-yellow-500 text-yellow-500" size={20} />
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed italic">"{testimonial.comment}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-slate-100">{testimonial.name}</h4>
                  <p className="text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
