export default function Header() {
  return (
    <header className="header">
      <div className="header__top">
        <span className="logo">◐ Banks UA</span>
        <div className="header__social">
          <span>◎</span><span>t</span><span>f</span>
        </div>
        <div className="header__icons"><span>🔍</span><span>👜</span></div>
      </div>
      <nav className="header__nav">
        <a href="/">Home</a>
        <a href="/">Banks ⌄</a>
        <a href="/">Blog</a>
        <a href="/">Contact</a>
      </nav>
    </header>
  );
}