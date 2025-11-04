import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-[hsl(var(--surface))]/40 backdrop-blur-md border-t border-[hsl(var(--border))] py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-[hsl(var(--text))]/60 text-sm">
            © 2025 Aura. All rights reserved.
          </div>
          
          <nav className="flex gap-6">
            <Link
              to="/about"
              className="text-[hsl(var(--text))]/60 hover:text-[hsl(var(--text))] transition-colors text-sm"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-[hsl(var(--text))]/60 hover:text-[hsl(var(--text))] transition-colors text-sm"
            >
              Contact
            </Link>
            <Link
              to="/privacy"
              className="text-[hsl(var(--text))]/60 hover:text-[hsl(var(--text))] transition-colors text-sm"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="text-[hsl(var(--text))]/60 hover:text-[hsl(var(--text))] transition-colors text-sm"
            >
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};
