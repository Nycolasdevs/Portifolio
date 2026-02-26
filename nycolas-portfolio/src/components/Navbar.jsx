export default function Navbar() {
  return (
    <nav>
      <a href="#" className="logo">Nycolas<span>.</span></a>

      <ul className="nav-links">
        <li><a href="#about">Sobre</a></li>
        <li><a href="#especialidades">Especialidades</a></li>
        <li><a href="#portfolio">Portfólio</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>

      <div className="nav-social">
        <a href="https://wa.me/5588997438877">📱</a>
        <a href="https://instagram.com">📷</a>
        <a href="https://linkedin.com/in/nycolas">💼</a>
      </div>
    </nav>
  )
}