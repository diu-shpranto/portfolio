export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <span>© {year} MD SADEK HOSSAIN PRANTO</span>
      <span>FRONT-END DEVELOPER — DHAKA, BD</span>
    </footer>
  );
}
