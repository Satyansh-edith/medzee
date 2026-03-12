import { Activity } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 glass-panel relative z-10 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Activity className="text-primary" size={28} />
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                Medezee
              </span>
            </Link>
            <p className="text-slate-500 mb-6 max-w-xs">
              Your health, simplified and affordable. AI-powered diagnostics, price comparisons, and environmental alerts at your fingertips.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4 font-heading">Services</h3>
            <ul className="space-y-3 text-slate-500">
              <li><Link href="/symptoms" className="hover:text-primary transition-colors">Symptom Checker</Link></li>
              <li><Link href="/doctors" className="hover:text-primary transition-colors">Find a Doctor</Link></li>
              <li><Link href="/medicines" className="hover:text-primary transition-colors">Compare Medicines</Link></li>
              <li><Link href="/alerts" className="hover:text-primary transition-colors">Health Alerts</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4 font-heading">Company</h3>
            <ul className="space-y-3 text-slate-500">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4 font-heading">Subscribe</h3>
            <p className="text-slate-500 mb-4 text-sm">Get the latest health alerts and platform updates.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/20 rounded-l-lg px-4 py-2 w-full focus:outline-none focus:border-primary text-foreground"
              />
              <button 
                type="button" 
                className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-r-lg transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Medezee. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="hover:text-primary cursor-pointer transition-colors">Twitter</span>
            <span className="hover:text-primary cursor-pointer transition-colors">LinkedIn</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
