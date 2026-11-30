import Link from 'next/link'
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="/" className="footer-mark">AFTERFORM<span>®</span></Link>
      <span className="footer-note">Independent by nature. Available worldwide.</span>
      <span className="footer-credit">© {new Date().getFullYear()} · Made with intention</span>
    </footer>
  )
}
