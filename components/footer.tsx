import Link from "next/link"
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-blue-500/20 bg-slate-950">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 mb-4">
              InvestigBot
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Advanced AI-powered trading platform for maximizing your financial potential.
            </p>
          </div>

          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#features" className="text-slate-400 hover:text-blue-400 text-sm">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-slate-400 hover:text-blue-400 text-sm">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="text-slate-400 hover:text-blue-400 text-sm">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#about" className="text-slate-400 hover:text-blue-400 text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-slate-400 hover:text-blue-400 text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-blue-400 text-sm">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-100 font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-slate-400 hover:text-blue-400 text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-blue-400 text-sm">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-slate-400 hover:text-blue-400 text-sm">
                  Risk Disclosure
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-blue-500/20">
          <p className="text-slate-400 text-sm">© 2026 InvestigBot. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
              <Facebook size={20} />
            </Link>
            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
              <Twitter size={20} />
            </Link>
            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
              <Linkedin size={20} />
            </Link>
            <Link href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
              <Instagram size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
