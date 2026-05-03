import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/SocialIcons";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-espresso text-crema mt-20">
      <div className="container-tight py-16 grid gap-12 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl">{site.name}</h3>
          <p className="font-italic-display text-terracotta text-base mt-1">
            {site.motto}
          </p>
          <p className="text-sm text-crema/70 mt-4 max-w-xs">{site.description}</p>
        </div>

        <div>
          <h4 className="font-display text-base mb-4">Kontakt</h4>
          <ul className="space-y-3 text-sm text-crema/80">
            <li className="flex gap-3">
              <MapPin className="size-4 mt-0.5 text-terracotta shrink-0" />
              <span>
                {site.address.street}
                <br />
                {site.address.zip} {site.address.city}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="size-4 mt-0.5 text-terracotta shrink-0" />
              <a href={site.phoneHref} className="hover:text-terracotta">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="size-4 mt-0.5 text-terracotta shrink-0" />
              <a href={`mailto:${site.email}`} className="hover:text-terracotta">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base mb-4">Otevírací doba</h4>
          <ul className="space-y-2 text-sm text-crema/80">
            {site.hours.map((h) => (
              <li key={h.day} className="flex justify-between max-w-[260px]">
                <span>{h.day}</span>
                <span className="text-crema/60">{h.range}</span>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 mt-6">
            <Link
              href={site.social.instagram}
              aria-label="Instagram"
              className="size-10 rounded-full bg-crema/10 hover:bg-terracotta flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="size-4" />
            </Link>
            <Link
              href={site.social.facebook}
              aria-label="Facebook"
              className="size-10 rounded-full bg-crema/10 hover:bg-terracotta flex items-center justify-center transition-colors"
            >
              <FacebookIcon className="size-4" />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-crema/10">
        <div className="container-tight py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-crema/50">
          <span>© {new Date().getFullYear()} {site.name}. Všechna práva vyhrazena.</span>
          <span className="font-italic-display">Made with espresso in Karlín</span>
        </div>
      </div>
    </footer>
  );
}
