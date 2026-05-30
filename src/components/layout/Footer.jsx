import React from 'react';
import { Calendar } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center">
                <Calendar className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-heading text-lg font-bold">CourtBook</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Book your favorite courts in seconds. Tennis, Padel, Volleyball & Soccer — all in one place.
            </p>
          </div>
          <div>
            <h4 className="font-heading font-semibold mb-3">Sports</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Tennis</li>
              <li>Padel</li>
              <li>Sand Volleyball</li>
              <li>Soccer 7v7</li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/50 mt-8 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} CourtBook. All rights reserved.
        </div>
      </div>
    </footer>
  );
}