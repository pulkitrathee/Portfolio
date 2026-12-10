export default function Footer({ scrollTo }) {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('#home'); }}>Pulkit <span>↗</span></a>
      <p>Copyright &copy; {new Date().getFullYear()} Pulkit. All rights reserved.</p>
      <a className="back-to-top" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('#home'); }}>Back to top ↑</a>
    </footer>
  );
}
