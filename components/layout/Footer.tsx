import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, Mail, MapPin, Download, FileText, ClipboardList } from 'lucide-react';
import { ASSETS, NAV_ITEMS, CONTACT_INFO } from '../../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-pmw-navy text-white pt-16 pb-8 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pmw-orange/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="space-y-6">
            <img src={ASSETS.LOGO_FULL} alt="PMW Logo" className="h-16 brightness-0 invert opacity-90" />
            <p className="text-pmw-light/80 leading-relaxed">
              Dignity Through Mobility.<br/>
              Award-winning wheelchair repairs in Alexandra, Johannesburg.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pmw-orange transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pmw-orange transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-6 text-pmw-gold">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="text-pmw-light/70 hover:text-white hover:pl-2 transition-all duration-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Downloads */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-6 text-pmw-gold">Downloads</h3>
            <div className="space-y-3">
              <a
                href="/downloads/PMW_Company_Profile.pdf"
                download="Phalane_Miracle_Wheels_Profile.pdf"
                className="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-pmw-orange transition-colors group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20">
                  <FileText size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm">Company Profile</div>
                  <div className="text-xs text-pmw-light/60">PDF Document</div>
                </div>
                <Download size={16} className="ml-auto opacity-60" />
              </a>
              <a
                href="/downloads/PMW_Service_Request_Form.pdf"
                download="PMW_Service_Request_Form.pdf"
                className="flex items-center gap-3 p-3 bg-white/10 rounded-xl hover:bg-pmw-orange transition-colors group"
              >
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20">
                  <ClipboardList size={20} />
                </div>
                <div>
                  <div className="font-bold text-sm">Service Request Form</div>
                  <div className="text-xs text-pmw-light/60">PDF Form</div>
                </div>
                <Download size={16} className="ml-auto opacity-60" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-heading font-bold mb-6 text-pmw-gold">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-pmw-light/80">
                <MapPin className="mt-1 flex-shrink-0 text-pmw-orange" size={20} />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-pmw-light/80">
                <Phone className="flex-shrink-0 text-pmw-orange" size={20} />
                <span>{CONTACT_INFO.phone1} / {CONTACT_INFO.phone2}</span>
              </li>
              <li className="flex items-center space-x-3 text-pmw-light/80">
                <Mail className="flex-shrink-0 text-pmw-orange" size={20} />
                <span>{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-pmw-light/50">
          <p>&copy; {new Date().getFullYear()} Phalane Miracle Wheels PTY (LTD). All rights reserved.</p>
          <p className="mt-2">100% Black-Owned | Level 1 B-BBEE</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;