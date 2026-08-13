export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} SignalBoard</span>
        <span>Built with React Router DOM</span>
      </div>
    </footer>
  );
}
