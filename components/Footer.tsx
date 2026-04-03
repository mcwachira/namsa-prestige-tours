import Link from "next/link";
import { MapPin, Phone, Mail} from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";


const FOOTER_LINKS = {
  Explore: [
    { label: "Tours", to: "/tours" },
    { label: "Destinations", to: "/destinations" },
    { label: "Blog", to: "/blog" },
    { label: "About Us", to: "/about" },
  ],
  Support: [
    { label: "Contact Us", to: "/contact" },
    { label: "FAQs", to: "/contact" },
    { label: "Terms & Conditions", to: "/about" },
    { label: "Privacy Policy", to: "/about" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="text-2xl font-heading font-bold text-gradient-gold mb-4">
              Namsa Prestige
            </h3>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed mb-6">
              Curating extraordinary African travel experiences with luxury, safety, and authentic cultural immersion.
            </p>
        <div className="flex gap-3">
  {[
    { icon: FaFacebookF, href: "#" },
    { icon: FaInstagram, href: "#" },
    { icon: FaTwitter, href: "#" },
    { icon: FaYoutube, href: "#" },
  ].map(({ icon: Icon, href }, i) => (
    <a
      key={i}
      href={href}
      className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
    >
      <Icon className="h-4 w-4" />
    </a>
  ))}
</div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading font-semibold text-lg mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.to}
                      className="text-sm text-secondary-foreground/70 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-secondary-foreground/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                Nairobi, Kenya
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                +254 700 000 000
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                info@namsaprestige.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-12 pt-8 text-center text-sm text-secondary-foreground/50">
          © {new Date().getFullYear()} Namsa Prestige Tours. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
