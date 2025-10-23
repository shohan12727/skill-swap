import { Mail, Phone, Facebook, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 ">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-11/12 mx-auto">
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={20} /> <span>aishohan001@gmail.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={20} /> <span>01887104758</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a
              href="https://www.facebook.com/ashraful.islam.shohan.467732"
              target="_blank"
              className="hover:text-white"
            >
              <Facebook size={25} />
            </a>
            <a
              href="https://x.com/ShohanIsla31952"
              target="_blank"
              className="hover:text-white"
            >
              <Twitter size={25} />
            </a>
            <a
              href="https://github.com/shohan12727"
              target="_blank"
              className="hover:text-white"
            >
              <Github size={25} />
            </a>
            <a
              href="https://www.linkedin.com/in/ashraful-islam-shohan-094b6530b/"
              target="_blank"
              className="hover:text-white"
            >
              <Linkedin size={25} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white hover:underline">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} King Shohan. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
