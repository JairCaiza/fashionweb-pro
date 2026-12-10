import { Camera, Users, Music2, ArrowUpRight, Share2 } from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { businessConfig } from "../../../config/business.config";

import type {
  ContactSocialItem,
  ContactSocialPlatform,
} from "../types/contact.types";

/* =========================================
   ICONOS
========================================= */

const socialIcons: Record<ContactSocialPlatform, LucideIcon> = {
  facebook: Users,
  instagram: Camera,
  tiktok: Music2,
};

/* =========================================
   VALIDAR ENLACES
========================================= */

function isValidSocialUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return url.protocol === "https:" && Boolean(url.hostname);
  } catch {
    return false;
  }
}

/* =========================================
   REDES SOCIALES
========================================= */

export default function ContactSocial() {
  const socialLinks: ContactSocialItem[] = [
    {
      platform: "facebook",
      name: "Facebook",
      description: "Novedades y comunidad",
      url: businessConfig.social.facebook,
    },
    {
      platform: "instagram",
      name: "Instagram",
      description: "Inspiración y colecciones",
      url: businessConfig.social.instagram,
    },
    {
      platform: "tiktok",
      name: "TikTok",
      description: "Contenido y tendencias",
      url: businessConfig.social.tiktok,
    },
  ];

  const activeLinks = socialLinks.filter((social) =>
    isValidSocialUrl(social.url),
  );

  if (activeLinks.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="contact-social-title"
      className="rounded-3xl bg-primary px-6 py-12 text-center shadow-elevated sm:px-10"
    >
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-white">
        <Share2 size={30} aria-hidden="true" />
      </div>

      <h2
        id="contact-social-title"
        className="font-heading text-3xl font-bold text-white"
      >
        Conecta con nosotros
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/90">
        Descubre nuestras novedades, colecciones, tendencias e inspiración en
        redes sociales.
      </p>

      <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activeLinks.map((social) => {
          const Icon = socialIcons[social.platform];

          return (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 text-left transition-colors hover:bg-white/20"
            >
              <Icon
                size={28}
                className="shrink-0 text-white"
                aria-hidden="true"
              />

              <div className="min-w-0 flex-1">
                <p className="font-heading text-sm font-bold text-white">
                  {social.name}
                </p>

                <p className="mt-1 text-xs text-white/80">
                  {social.description}
                </p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-white"
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </section>
  );
}
