import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Container, Card, Form, Pagination, Alert } from 'react-bootstrap';

export default function Gerenciamento() {
  const [achados, setAchados] = useState([]);
  
  // NOVOS ESTADOS PARA PESQUISA E PAGINAÇÃO
  const [busca, setBusca] = useState('');
  const [paginaAtual, setPaginaAtual] = useState(1);
  const itensPorPagina = 20; // Limite de 20 itens como pediste

  const carregarDados = () => {
    // Atenção à porta 4001 que configuramos antes
    axios.get('http://localhost:4001/achados')
      .then(res => setAchados(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Este objeto é realmente seu? Ao confirmar, ele será removido da lista.")) {
      axios.delete(`http://localhost:4001/achados/${id}`)
        .then(() => {
          alert("Devolvido com sucesso!");
          carregarDados(); 
        })
        .catch(err => alert("Erro ao excluir."));
    }
  };

  // --- LÓGICA DE FILTRO E PAGINAÇÃO ---

  // 1. Filtra primeiro (Pelo Nome OU pelo Local)
  const dadosFiltrados = achados.filter((item) => 
    item.nome_objeto.toLowerCase().includes(busca.toLowerCase()) || 
    item.local_encontrado.toLowerCase().includes(busca.toLowerCase())
  );

  // 2. Calcula quais itens mostrar nesta página
  const indexUltimoItem = paginaAtual * itensPorPagina;
  const indexPrimeiroItem = indexUltimoItem - itensPorPagina;
  const itensAtuais = dadosFiltrados.slice(indexPrimeiroItem, indexUltimoItem);

  // 3. Calcula o total de páginas
  const totalPaginas = Math.ceil(dadosFiltrados.length / itensPorPagina);

  // Função para mudar de página
  const mudarPagina = (numero) => setPaginaAtual(numero);

  // Ao pesquisar, volta para a página 1
  const handleBusca = (e) => {
    setBusca(e.target.value);
    setPaginaAtual(1);
  };

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-sm">
        <h2 className="mb-3">O objeto é meu 🙋‍♂️</h2>
        <p className="text-muted">Identifique o seu objeto na lista abaixo e clique no botão para retirá-lo.</p>
        
        {/* BARRA DE PESQUISA */}
        <Form.Group className="mb-3">
            <Form.Control 
                type="text" 
                placeholder="🔎 Pesquisar na tabela (Nome ou Local)..." 
                value={busca} 
                onChange={handleBusca}
            />
        </Form.Group>

        <Table striped bordered hover responsive>
          <thead className="bg-dark text-white">
            <tr>
              <th>ID</th>
              <th>Objeto</th>
              <th>Local Encontrado</th>
              <th>Data</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {itensAtuais.length > 0 ? (
                itensAtuais.map((item) => (
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.nome_objeto}</td>
                    <td>{item.local_encontrado}</td>
                    <td>{new Date(item.data_encontrado).toLocaleDateString()}</td>
                    <td>
                    <Button variant="success" size="sm" onClick={() => handleDelete(item.id)}>
                        É meu! (Baixar)
                    </Button>
                    </td>
                </tr>
                ))
            ) : (
                <tr>
                    <td colSpan="5" className="text-center py-4">
                        {achados.length === 0 ? "Nenhum registro no banco." : "Nenhum item encontrado com essa pesquisa."}
                    </td>
                </tr>
            )}
          </tbody>
        </Table>

        {/* PAGINAÇÃO (Só aparece se tiver mais de 20 itens ou páginas) */}
        {totalPaginas > 1 && (
            <div className="d-flex justify-content-center mt-3">
                <Pagination>
                    <Pagination.First onClick={() => mudarPagina(1)} disabled={paginaAtual === 1} />
                    <Pagination.Prev onClick={() => mudarPagina(paginaAtual - 1)} disabled={paginaAtual === 1} />
                    
                    {[...Array(totalPaginas)].map((_, index) => (
                        <Pagination.Item 
                            key={index + 1} 
                            active={index + 1 === paginaAtual}
                            onClick={() => mudarPagina(index + 1)}
                        >
                            {index + 1}
                        </Pagination.Item>
                    ))}

                    <Pagination.Next onClick={() => mudarPagina(paginaAtual + 1)} disabled={paginaAtual === totalPaginas} />
                    <Pagination.Last onClick={() => mudarPagina(totalPaginas)} disabled={paginaAtual === totalPaginas} />
                </Pagination>
            </div>
        )}

      </Card>
    </Container>
  );
}