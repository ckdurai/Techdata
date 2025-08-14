import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { footerData } from "@/utils/footerData";

type SocialIcon = "Facebook" | "Twitter" | "Instagram" | "Linkedin";
const iconMap: Record<SocialIcon, React.ComponentType<{ size?: number; className?: string }>> = {
  Facebook,
  Twitter,
  Instagram,
  Linkedin
};

const Footer = () => {
  return (
    <footer className="bg-[#035758] text-white relative">
      <div className="max-w-7xl mx-auto lg:px-0 px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:gap-8">

          {/* Logo & About */}
          <div>
            <Image width={220} height={100} src={footerData.company.logo} alt="Logo" />
            <p className="text-lg font-semibold mt-5">{footerData.company.name}</p>

            <div className="mt-5">
              {/* Address */}
              <div className="flex gap-5 items-start">
                <MapPin />
                <p className="text-light text-sm lg:w-[50%]">{footerData.company.address}</p>
              </div>

              {/* Phone */}
              <div className="flex gap-5 items-start mt-5">
                <Phone />
                <p className="text-light text-sm lg:w-[50%]">{footerData.company.phone}</p>
              </div>

              {/* Email */}
              <div className="flex gap-5 items-start mt-5">
                <Mail />
                <p className="text-light text-sm lg:w-[50%]">{footerData.company.email}</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold lg:mt-0 mt-10">Quick Links</h3>
            <ul className="mt-2 space-y-2 grid lg:grid-cols-2 grid-cols-1">
              {footerData.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-white hover:text-[#08BED5]">
                    - {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold lg:block hidden">Join the community</h3>
            <div className="flex space-x-8 lg:mt-4 mt-10 mb-4">
              {footerData.socialLinks.map((social, index) => {
                const Icon = iconMap[social.icon as SocialIcon];
                return (
                  <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#08BED5]">
                    <Icon size={30} className="text-white" />
                  </a>
                );
              })}
            </div>
            <p className="text-sm lg:mt-5 mt-10">{footerData.disclaimer}</p>
          </div>

          {/* Background Image */}
          <Image
            className="absolute right-0 w-[350px] lg:opacity-100 opacity-50"
            width={220}
            height={100}
            src={footerData.company.blueprintImage}
            alt="Blueprint"
          />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-6 text-center pt-4 text-gray-900 text-sm bg-white py-6">
        <div className="font-light text-sm lg:flex justify-between lg:max-w-7xl m-auto lg:px-0 px-6">
          <p>{footerData.copyright}</p>
          <div className="flex gap-2 justify-center lg:mt-0 mt-4">
            <Link className="hover:text-[#08BED5]" href="/privacy-policy/">Privacy Policy</Link> |
            <Link className="hover:text-[#08BED5]" href="/terms-conditions/">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
