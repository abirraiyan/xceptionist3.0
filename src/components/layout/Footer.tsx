export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/10 text-center text-white/40 bg-charcoal">
      <div className="container mx-auto px-6">
        <p>© {new Date().getFullYear()} Xceptionist Agency. All rights reserved.</p>
      </div>
    </footer>
  );
}
