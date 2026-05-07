import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <header className="header-container">
      <h1>🚙 Controle de Estacionamento</h1>
      <nav className="nav-container">
        <Link 
          to="/" 
          className={`nav-btn ${location.pathname === '/' ? 'active' : ''}`}
        >
          Cadastro de Reserva
        </Link>
        <Link 
          to="/listagem" 
          className={`nav-btn ${location.pathname === '/listagem' ? 'active' : ''}`}
        >
          Listagem de Vagas
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;