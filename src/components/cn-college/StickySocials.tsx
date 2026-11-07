import {
  Phone,
  MessageCircle,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export const StickySocials = () => {
  const socials = [
    {
      icon: Phone,
      href: "tel:+916549291150",
      label: "Call Us",
      background: "bg-green-600",
    },
    {
      icon: MessageCircle,
      href: "https://wa.me/916549291150",
      label: "WhatsApp",
      background: "bg-green-500",
    },
    {
      icon: FaFacebookF,
      href: "#",
      label: "Facebook",
      background: "bg-blue-600",
    },
    {
      icon: FaInstagram,
      href: "#",
      label: "Instagram",
      background: "bg-pink-600",
    },
    {
      icon: FaYoutube,
      href: "#",
      label: "YouTube",
      background: "bg-red-600",
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {socials.map((social, i) => {
        const Icon = social.icon;

        return (
          <a
            key={i}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative flex items-center justify-center
          w-11 h-11 rounded-full
          text-white
          shadow-md transition-all duration-300
          hover:scale-105 ${social.background}`}
          >
            <Icon className="w-5 h-5" />

            <span
              className="
            absolute right-14 whitespace-nowrap
            bg-[#0B0F4F] text-white text-xs
            px-2 py-1 rounded-md
            opacity-0 translate-x-2
            group-hover:opacity-100
            group-hover:translate-x-0
            transition-all duration-300
          "
            >
              {social.label}
            </span>
          </a>
        );
      })}
    </div>
  );
};