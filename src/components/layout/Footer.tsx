import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react'
import NewsletterSignup from '../common/NewsletterSignup'

// TikTok SVG Icon
const TikTokIcon = () => (
  <svg 
    width="20" 
    height="20" 
    viewBox="0 0 48 48" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M42 12.209a10.019 10.019 0 01-6.019-1.792 10.024 10.024 0 01-3.504-4.021A10.102 10.102 0 0131.828 3H24v28a5 5 0 11-5-5 5.04 5.04 0 011.75.314V19.69A10 10 0 1024 41V16.086a14.11 14.11 0 005.172 3.457A14.083 14.083 0 0036 20.8v-8.591z" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    shop: [
      { name: 'Hoodies', path: '/shop?category=hoodies' },
      { name: 'Sweatshirts', path: '/shop?category=sweatshirts' },
      { name: 'Pants', path: '/shop?category=pants' },
      { name: 'New Arrivals', path: '/shop?sort=newest' },
    ],
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Contact', path: '/contact' },
      { name: 'Size Chart', path: '/size-chart' },
      { name: 'Shipping Info', path: '/shipping-info' },
    ],
    support: [
      { name: 'FAQ', path: '/faq' },
      { name: 'Returns', path: '/returns' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
      { name: 'Terms of Service', path: '/terms-of-service' },
    ],
  }

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/xreaperxx12/', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/share/1HDBD9kxhS/', label: 'Facebook' },
    { icon: TikTokIcon, href: 'https://www.tiktok.com/@reaper.eg?_r=1&_t=ZS-91mqncTHhRM', label: 'TikTok' },
  ]

  return (
    <footer className="bg-reaper-charcoal border-t border-reaper-bone/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <Link to="/" className="inline-block">
                <h2 className="text-3xl font-serif font-black text-reaper-gold">
                  THE REAPER
                </h2>
              </Link>

              <p className="text-reaper-bone/80 max-w-md">
                Premium streetwear brand crafting unique pieces for the bold and fearless.
              </p>

              <div className="space-y-2 text-reaper-bone/80">
                <div className="flex items-center space-x-2">
                  <MapPin size={16} />
                  <span>Online Store</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone size={16} />
                  <span>+20 1026823644</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail size={16} />
                  <span>info@thereaper.com</span>
                </div>
              </div>

              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-reaper-black hover:bg-reaper-gold hover:text-reaper-black 
                               text-reaper-bone transition-all duration-300"
                  >
                    <social.icon />
                  </motion.a>
                ))}
              </div>

            </motion.div>
          </div>

          {/* LINK SECTIONS */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold text-reaper-gold mb-4 capitalize">
                {category}
              </h3>

              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-reaper-bone/80 hover:text-reaper-gold transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-reaper-bone/10">
          <h3 className="text-lg font-semibold text-reaper-gold mb-4">
            Join The Rebellion
          </h3>
          <p className="text-reaper-bone/80 mb-4">
            Subscribe to get exclusive drops, early access, and special offers.
          </p>
          <NewsletterSignup />
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-reaper-bone/10 
                        flex flex-col md:flex-row justify-between items-center">
          <p className="text-reaper-bone/60 text-sm">
            © {currentYear} THE REAPER. All rights reserved.
          </p>

          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy-policy" className="text-reaper-bone/60 hover:text-reaper-gold text-sm">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-reaper-bone/60 hover:text-reaper-gold text-sm">
              Terms of Service
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
