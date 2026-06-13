// components/footer.tsx
import Link from 'next/link';

const BASE_URL = 'https://riznetofficial.com/';

export function Footer() {
  return (
    <footer className="footer-main glass">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div className="footer-column">
            <h3 className="text-lg font-bold text-primary mb-4 pb-2 relative after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-10 after:h-px after:bg-primary after:opacity-80">
              Our Services
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/subscribe" className="text-muted-foreground hover:text-primary transition-colors">
                  Follow Me For More
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Phone & Laptop Repair
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-muted-foreground hover:text-primary transition-colors">
                  AI-Powered Support
                </Link>
              </li>
              <li>
                <Link href="/services#diagnostic" className="text-muted-foreground hover:text-primary transition-colors">
                  Free Diagnostic
                </Link>
              </li>
              <Link href="/tracking" className="text-muted-foreground hover:text-primary transition-colors">
                 Track Service
                </Link>
              <li>
                <Link href="/garansi" className="text-muted-foreground hover:text-primary transition-colors">
                  30-Day Warranty
                </Link>
              </li>
            </ul>
          </div>


          <div className="footer-column">
            <h3 className="text-lg font-bold text-primary mb-4 pb-2 relative after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-10 after:h-px after:bg-primary after:opacity-80">
              Articles & Help
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/artikel" className="text-muted-foreground hover:text-primary transition-colors">
                  Tech Articles
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-muted-foreground hover:text-primary transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Latest Updates
                </Link>
              </li>
              <li>
                <Link href="/update-news" className="text-muted-foreground hover:text-primary transition-colors">
                  Tech Tips & News
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-muted-foreground hover:text-primary transition-colors">
                  Find a Solution
                </Link>
              </li>
            </ul>
          </div>


          <div className="footer-column">
            <h3 className="text-lg font-bold text-primary mb-4 pb-2 relative after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-10 after:h-px after:bg-primary after:opacity-80">
              Legal & Security
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookie" className="text-muted-foreground hover:text-primary transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-muted-foreground hover:text-primary transition-colors">
                  Disclaimer
                </Link>
              </li>
               <Link href="/copyright" className="text-muted-foreground hover:text-primary transition-colors">
                  Copyright
                </Link>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="text-lg font-bold text-primary mb-4 pb-2 relative after:content-[''] after:absolute after:-bottom-0.5 after:left-0 after:w-10 after:h-px after:bg-primary after:opacity-80">
              Contact & Social
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/testimoni" className="text-muted-foreground hover:text-primary transition-colors">
                  Customer Testimonials
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-muted-foreground hover:text-primary transition-colors">
                  Submit a Review
                </Link>
              </li>
              <li>
                <Link href={BASE_URL} className="text-muted-foreground hover:text-primary transition-colors">
                  Homepage
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Riz.Net
                </Link>
              </li>
            </ul>
          </div>
        </div>


        <div className="social-icons mb-6 flex justify-center gap-4">
          {[
            { href: 'https://www.instagram.com/rizelwinhaner', icon: '/icons/instagram.svg', label: 'Instagram'},
            { href: 'https://www.facebook.com/Mazrizzzzz', icon: '/icons/facebook.svg', label: 'Facebook'},
            { href: 'https://www.tiktok.com/@rizelwinhaner', icon: '/icons/tiktok.svg', label: 'TikTok'},
            { href: 'https://www.youtube.com/@rizelwinhanerjr', icon: '/icons/youtube.svg', label: 'YouTube'},
          ].map((item, i) => (
            <a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer nofollow"
              aria-label={item.label}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 hover:bg-primary/20 hover:scale-110"
            >
              <img
                src={item.icon}
                alt=""
                width="24"
                height="24"
                className="filter brightness-150"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>


      <div className="pt-5 text-center border-t border-border/30">
  <p className="copyright text-muted-foreground">
    <Link 
      href="/copyright" 
      className="inline-flex items-center gap-1 hover:text-primary transition-colors group"
    >
      <span className="text-lg group-hover:scale-110 transition-transform">©</span>
      <span>
        {new Date().getFullYear()}{' '}
        <span className="text-primary hover:text-primary/80 font-semibold transition-colors">
          Riz.Net Official
        </span>
      </span>
    </Link>
    <span className="font-medium text-accent"> — Professional Phone & Laptop Repair</span>.
  </p>
  <div className="mt-2 text-sm leading-relaxed text-muted-foreground/85 text-balance">
    Jl. Melati No.10, Central Jakarta {' '}
  </div>
  <p className="mt-3 text-xs text-muted-foreground/60 italic">
    <Link 
      href="/copyright" 
      className="hover:text-primary transition-colors underline decoration-dotted underline-offset-2"
    >
      View Full Copyright Declaration →
    </Link>
  </p>
</div>
      </div>
    </footer>
  );
}