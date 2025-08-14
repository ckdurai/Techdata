import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaXTwitter, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa6";


const Footer = () => {
  return (
    <footer className="bg-[#2c3e50] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:gap-8">
          {/* Logo & About */}
          <div>
            <Image width={170} height={100} src="/assets/images/foot-logo.png" alt="Logo" />
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-lg font-semibold lg:mt-0 mt-5">Explore</h3>
            <ul className="mt-2 space-y-2">
              {[
                { name: "Home", path: "/aboutus/" },
                { name: "Solutions", path: "/contactus/" },
                { name: "Services", path: "/franchise-podcast/" },
                { name: "Insustries", path: "/franchise-podcast/" },
                { name: "Training & Support", path: "/franchise-podcast/" },
                { name: "About Us", path: "/franchise-podcast/" },
                { name: "Contact Us", path: "/franchise-podcast/" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-white hover:text-red-600">
                    - {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-lg font-semibold lg:block hidden">Support</h3>
            <ul className="mt-2 space-y-2">
              {[
                { name: "Request a Consultation", path: "/caddcentre/" },
                { name: "Request a Callback", path: "/livewire/" },
                { name: "Schedule a Demo", path: "/dreamzone/" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-white hover:text-red-600">
                    - {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>




          {/* Social Media */}
          <div className="flex gap-2 lg:mt-0 mt-5">
            <h3 className="text-lg font-semibold">Follow Us:</h3>
            <div className="flex space-x-4 mt-1">
              {[
                { icon: <FaFacebook size={20} />, url: "https://www.facebook.com/profile.php?id=61564454867967" },
                { icon: <FaXTwitter size={20} />, url: "https://x.com/cadd_franchise" },
                { icon: <FaInstagram size={20} />, url: "https://www.instagram.com/cadd_centre_franchise_connect/" },
                { icon: <FaLinkedin size={20} />, url: "https://www.linkedin.com/company/cadd-centre-franchise-connect/" },
                { icon: <FaYoutube size={20} />, url: "https://www.youtube.com/@CADDCentreFranchiseConnect" },
              ].map((social, index) => (
                <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className="hover:text-red-600">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
      </div>
      <div className="mt-6 text-center pt-4 text-gray-900 text-sm bg-gray-900 py-6">
        <div className=" text-white font-light text-sm lg:flex justify-between lg:max-w-7xl m-auto lg:px-0 px-6">
          <p>© CADD Centre Software Solutions {new Date().getFullYear() }, All rights reserved.</p>
          <div className="flex gap-2 justify-center lg:mt-0 mt-4">
            <Link className="hover:text-red-600" href="/privacy-policy/">Privacy Policy</Link>
            |
            <Link className="hover:text-red-600" href="/terms-conditions/">Terms & Conditions</Link>
          </div>
        </div>
        </div>
    </footer>
  );
};

export default Footer;
