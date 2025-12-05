import { Button } from "./ui/button";
import { Twitter, Youtube, Twitch, Instagram, Mail } from "lucide-react";
import { LegalDocumentType } from "./legal-document-viewer";

interface FooterProps {
  onOpenLegalDocument?: (type: LegalDocumentType) => void;
  onNavigate?: (sectionId: string) => void;
}

export function Footer({ onOpenLegalDocument, onNavigate }: FooterProps) {
  const handleLegalClick = (e: React.MouseEvent<HTMLAnchorElement>, type: LegalDocumentType) => {
    e.preventDefault();
    onOpenLegalDocument?.(type);
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent text-2xl mb-4">
              NECS 2026
            </div>
            <p className="text-slate-400">
              The premier national esports championship bringing the best teams together in Nashville.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => onNavigate?.('hero')} className="hover:text-cyan-400 transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate?.('teams')} className="hover:text-cyan-400 transition-colors">Teams</button></li>
              <li><button onClick={() => onNavigate?.('schedule')} className="hover:text-cyan-400 transition-colors">Schedule</button></li>
              <li><button onClick={() => onNavigate?.('tickets')} className="hover:text-cyan-400 transition-colors">Tickets</button></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white mb-4">Support</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Venue Info</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Accessibility</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white mb-4">Follow Us</h4>
            <div className="flex gap-3 mb-4">
              <Button size="icon" variant="outline" className="border-slate-700 hover:border-cyan-400 hover:text-cyan-400">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="border-slate-700 hover:border-purple-400 hover:text-purple-400">
                <Twitch className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="border-slate-700 hover:border-red-400 hover:text-red-400">
                <Youtube className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="border-slate-700 hover:border-pink-400 hover:text-pink-400">
                <Instagram className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Mail className="w-4 h-4" />
              <a href="mailto:info@necs2026.com" className="hover:text-cyan-400 transition-colors">
                info@necs2026.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-wrap justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2026 National Esports Championship Series. All rights reserved.</p>
          <div className="flex gap-6">
            <a 
              href="#privacy" 
              onClick={(e) => handleLegalClick(e, "privacy")}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Privacy Policy
            </a>
            <a 
              href="#terms" 
              onClick={(e) => handleLegalClick(e, "terms")}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Terms of Service
            </a>
            <a 
              href="#conduct" 
              onClick={(e) => handleLegalClick(e, "conduct")}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              Code of Conduct
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}