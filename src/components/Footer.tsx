import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="text-lg font-bold">AkshayaConsulting</span>
            </div>
            <p className="text-sm text-background/60 leading-relaxed">
              Empowering businesses with strategic consulting, data-driven insights,
              and actionable growth plans since 2018.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-background/60">
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-3 text-sm text-background/60">
              <li className="flex items-center gap-2">
                <Mail size={14} className="shrink-0" />
                hello@akshayaconsulting.com
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="shrink-0" />
                (123) 456-7890
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="shrink-0 mt-0.5" />
                123 Business Ave, Suite 100<br />San Francisco, CA 94102
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-background/10 text-center text-xs text-background/40">
          &copy; {new Date().getFullYear()} Akshaya Consulting. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
