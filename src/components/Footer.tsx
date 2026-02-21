import React, { useState } from 'react';
import { Ghost, Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Successfully subscribed to our newsletter!');
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-950 border-t-2 border-amber-500/40 mt-20 shadow-2xl shadow-amber-500/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Ghost className="h-7 w-7 text-amber-400" />
              <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-red-500 bg-clip-text text-transparent text-xl">
                Hallow Hirers
              </span>
            </div>
            <p className="text-slate-300 mb-4">
              The world's first licensed supernatural staffing agency. Connecting humans with monsters since 1823.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="h-9 w-9 rounded-full bg-slate-900 border-2 border-amber-500/30 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400/70 transition-colors hover:shadow-lg hover:shadow-amber-500/20"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-full bg-slate-900 border-2 border-amber-500/30 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400/70 transition-colors hover:shadow-lg hover:shadow-amber-500/20"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-full bg-slate-900 border-2 border-amber-500/30 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400/70 transition-colors hover:shadow-lg hover:shadow-amber-500/20"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="h-9 w-9 rounded-full bg-slate-900 border-2 border-amber-500/30 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-400/70 transition-colors hover:shadow-lg hover:shadow-amber-500/20"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-amber-400 mb-4 text-xl">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('monsters')}
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Hire Monsters
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('accessories')}
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Shop Accessories
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('story')}
                  className="text-slate-300 hover:text-amber-400 transition-colors"
                >
                  Our Story
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-amber-400 mb-4 text-xl">Customer Service</h3>
            <ul className="space-y-2 text-slate-300">
              <li className="hover:text-amber-400 transition-colors cursor-pointer">FAQ</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Shipping Info</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Returns Policy</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Monster Safety Guide</li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">Terms & Conditions</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-amber-400 mb-4 text-xl">Stay Spooky</h3>
            <p className="text-slate-300 mb-4">
              Subscribe to receive exclusive haunting tips and special offers.
            </p>
            <form onSubmit={handleNewsletterSignup} className="space-y-3">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-900 border-2 border-amber-500/30 text-slate-200 focus:border-amber-400"
                required
              />
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/20"
              >
                <Send className="h-4 w-4 mr-2" />
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t-2 border-amber-500/30 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-slate-300">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-amber-400" />
              <span>666 Haunted Hill Road, Salem, MA 01970</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-amber-400" />
              <span>1-800-HALLOW (425-5692)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-amber-400" />
              <span>hello@hallowhirers.com</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-amber-500/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400">
            © 2025 Hallow Hirers. All rights reserved. Licensed by the International Supernatural Commerce Board.
          </p>
          <div className="flex gap-4 text-slate-400">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-amber-400 transition-colors">Cookie Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-amber-400 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
