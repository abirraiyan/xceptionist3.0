import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-charcoal/80 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-black tracking-tighter">
          Xceptionist<span className="text-electric">.</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/services" className="text-white/70 hover:text-white transition-colors">Services</Link>
          <Link to="/portfolio" className="text-white/70 hover:text-white transition-colors">Portfolio</Link>
          <Link to="/quote" className="text-white/70 hover:text-white transition-colors">Quote</Link>
          <Link to="/contact" className="text-white/70 hover:text-white transition-colors">Contact</Link>
        </div>
        <Link to="/quote" className="px-6 py-2 bg-white text-charcoal font-bold rounded-full hover:bg-electric transition-colors">
          Start Project
        </Link>
      </div>
    </nav>
  );
}
