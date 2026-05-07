import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Cadastro from './components/Cadastro';
import Listagem from './components/Listagem';

function App() {
  return (
    <Router>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Cadastro />} />
          <Route path="/listagem" element={<Listagem />} />
        </Routes>
      </main>
      <footer>
        <p>Desenvolvido por <strong>@Adrian Castillo</strong></p>
      </footer>
    </Router>
  );
}

export default App;