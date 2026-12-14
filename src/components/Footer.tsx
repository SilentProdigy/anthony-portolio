import profilePhoto from '../assets/img/anthony-portrait.webp';
export default function Footer() {
  return <footer className="footer"><div className="container footer-inner"><a href="/" className="footer-brand"><img src={profilePhoto} alt="" /> Anthony Mark Lopez</a><span>Digital solutions · Web · GHL · Design · Support</span><nav className="v2-footer-nav" aria-label="Footer navigation"><a href="/about">About</a><a href="/portfolio">Portfolio</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a></nav><span>© {new Date().getFullYear()} All rights reserved.</span></div></footer>;
}
