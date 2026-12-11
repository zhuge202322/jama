import Image from "next/image";
import Link from "next/link";
import { Camera, Mail, MapPin, MessageCircle, Music2, Users } from "lucide-react";
import { navItems, siteConfig, whatsappUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo-frame">
            <Image
              alt="Lumina Voyage"
              height={1024}
              src="/images/logo.png"
              width={1536}
            />
          </div>
          <p>
            Custom photo booth experiences for events across Singapore.
          </p>
        </div>

        <div>
          <h2>Explore</h2>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/application">Refund</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2>Contact</h2>
          <ul className="footer-contact">
            <li>
              <Mail aria-hidden="true" size={17} />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              <MessageCircle aria-hidden="true" size={17} />
              <a href={whatsappUrl()} rel="noreferrer" target="_blank">
                WhatsApp
              </a>
            </li>
            <li>
              <MapPin aria-hidden="true" size={17} />
              <span>{siteConfig.address}</span>
            </li>
            <li>
              <Camera aria-hidden="true" size={17} />
              <a href={siteConfig.instagram} rel="noreferrer" target="_blank">
                Instagram
              </a>
            </li>
            <li>
              <Music2 aria-hidden="true" size={17} />
              <a href={siteConfig.tiktok} rel="noreferrer" target="_blank">
                TikTok: Lumina Voyage
              </a>
            </li>
            <li>
              <Users aria-hidden="true" size={17} />
              <a href={siteConfig.facebook} rel="noreferrer" target="_blank">
                Facebook: Lumina Voyage Tech
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-cta">
          <p className="eyebrow eyebrow-light">Planning an event?</p>
          <h2>Make your guests the story</h2>
          <Link className="button button-accent" href="/contact">
            Get a Free Quote
          </Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {siteConfig.legalName}
        </p>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
