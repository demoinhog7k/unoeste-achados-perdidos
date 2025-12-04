import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, Button, Container, Card } from 'react-bootstrap';

export default function Gerenciamento() {
  const [achados, setAchados] = useState([]);

  const carregarDados = () => {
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

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-sm">
        <h2 className="mb-3">O objeto é meu 🙋‍♂️</h2>
        <p className="text-muted">Identifique o seu objeto na lista abaixo e clique no botão para retirá-lo.</p>
        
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
            {achados.map((item) => (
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
            ))}
            {achados.length === 0 && (
                <tr>
                    <td colSpan="5" className="text-center">Nenhum registro encontrado.</td>
                </tr>
            )}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
}