import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header'; // O Menu do topo

// Importando as páginas que criamos
import Vitrine from './pages/Vitrine';
import Cadastro from './pages/Cadastro';
import Gerenciamento from './pages/Gerenciamento';

function App() {
  return (
    <BrowserRouter>
      {/* O Header fica fora das rotas para aparecer em todas as páginas */}
      <Header />
      
      <div className="container mt-4">
        <Routes>
          {/* Rota da Página Inicial (Vitrine) */}
          <Route path="/" element={<Vitrine />} />

          {/* Rota da Página de Cadastro - Era aqui que faltava! */}
          <Route path="/cadastro" element={<Cadastro />} />

          {/* Rota da Página de Gerenciamento (O objeto é meu) */}
          <Route path="/gerenciamento" element={<Gerenciamento />} />
        </Routes>
      </div>

      <footer className="text-center mt-5 mb-3 text-muted">
        <small>© 2025 Unoeste - Desenvolvimento de Sistemas</small>
      </footer>
    </BrowserRouter>
  );
}

export default App;