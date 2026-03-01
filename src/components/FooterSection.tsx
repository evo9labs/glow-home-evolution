import { Home, Mail, Phone, MapPin } from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="border-t border-border py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 text-primary font-bold text-xl mb-4">
              <Home className="w-5 h-5" />
              <span>AI On</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Pakistan's premier AI-powered smart home automation company. Comfort,
              security, and energy efficiency — all under one roof.
            </p>
          </div>

          <div>
            <h4 className="text-foreground font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {["Features", "Testimonials", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-foreground font-semibold mb-4">Get in Touch</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                +92 300 1234567
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                hello@aion.pk
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                Lahore, Pakistan
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          © 2026 AI On Smart Home Automation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
