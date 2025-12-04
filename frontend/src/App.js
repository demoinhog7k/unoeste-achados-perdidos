import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// Importa os componentes de layout
import Header from './components/Header';
import Footer from './components/Footer.js';

// Importa as páginas da aplicação
import Vitrine from './pages/Vitrine';
import Cadastro from './pages/Cadastro';
import Gerenciamento from './pages/Gerenciamento';

function App() {
  return (
    <Router>
      {/* O Header fica fora do Routes para ser exibido em todas as páginas */}
      <Header /> 
      
      <main className="container mt-4 mb-5">
        <Routes>
          {/* Rota da página inicial - Vitrine de Objetos */}
          <Route path="/" element={<Vitrine />} /> 
          
          {/* Rota para o Cadastro de um novo objeto */}
          <Route path="/cadastrar" element={<Cadastro />} /> 
          
          {/* Rota para Gerenciamento (Opção "O objeto é meu") */}
          <Route path="/gerenciar" element={<Gerenciamento />} />
          
          {/* Pode adicionar uma rota para 404/Não Encontrado se desejar */}
        </Routes>
      </main>

      {/* O Footer também fica fora do Routes */}
      <Footer />
    </Router>
  );
}

export default App;