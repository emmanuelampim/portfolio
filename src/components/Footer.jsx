export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-8 py-10 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
      <span className="font-mono text-xs text-paper-dim">
        © {new Date().getFullYear()} MANUEL AMPIM
      </span>
      <div className="flex gap-6 font-mono text-xs text-paper-dim">
        <a href="https://github.com" className="hover:text-paper transition-colors">GITHUB</a>
        <a href="https://linkedin.com" className="hover:text-paper transition-colors">LINKEDIN</a>
      </div>
    </footer>
  );
}
