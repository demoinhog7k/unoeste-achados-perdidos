// frontend/src/pages/Gerenciamento.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Table, Button, Spinner, Alert, Modal } from 'react-bootstrap';

const Gerenciamento = () => {
  const [achados, setAchados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [objetoToDelete, setObjetoToDelete] = useState(null);

  // Função para buscar os objetos (similar à da Vitrine, mas com reuso)
  const fetchAchados = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:4000/achados');
      setAchados(response.data);
      setError('');
    } catch (err) {
      console.error("Erro ao buscar objetos achados:", err);
      setError('Não foi possível carregar a lista de objetos para gerenciamento.');
    } finally {
      setLoading(false);
    }
  };
  
  // Função para abrir o modal de confirmação de exclusão
  const handleDeleteClick = (objeto) => {
    setObjetoToDelete(objeto);
    setShowModal(true);
  };
  
  // Função de exclusão
  const confirmDelete = async () => {
    if (objetoToDelete) {
      try {
        // Chamada DELETE para o endpoint do backend
        await axios.delete(`http://localhost:4000/achados/${objetoToDelete.id}`);
        alert(`Objeto "${objetoToDelete.nome}" excluído com sucesso!`);
        // Atualiza a lista removendo o objeto excluído
        fetchAchados(); 
      } catch (err) {
        console.error("Erro ao excluir objeto:", err);
        setError('Erro ao excluir o objeto. Tente novamente.');
      } finally {
        setShowModal(false);
        setObjetoToDelete(null);
      }
    }
  };

  useEffect(() => {
    fetchAchados();
  }, []);

  return (
    <Container>
      <h2 className="mb-4">O Objeto é Meu - Gerenciamento de Achados 🗑️</h2>
      <p className="lead">Se você encontrar seu objeto nesta lista, use a opção de exclusão para remover o registro após a devolução. Lembre-se, esta é uma área administrativa!</p>
      
      {loading && <div className="text-center"><Spinner animation="border" role="status"><span className="visually-hidden">Carregando...</span></Spinner></div>}
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      {!loading && achados.length > 0 && (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Tipo</th>
              <th>Local</th>
              <th>Data</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {achados.map((objeto) => (
              <tr key={objeto.id}>
                <td>{objeto.id}</td>
                <td>{objeto.nome}</td>
                <td>{objeto.tipoObjeto ? objeto.tipoObjeto.nome : 'Desconhecido'}</td>
                <td>{objeto.localEncontrado}</td>
                <td>{new Date(objeto.dataEncontrado).toLocaleDateString()}</td>
                <td>
                  <Button 
                    variant="danger" 
                    size="sm" 
                    onClick={() => handleDeleteClick(objeto)}
                  >
                    Excluir
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      
      {/* Modal de Confirmação de Exclusão */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirmação de Exclusão</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Tem certeza de que deseja **excluir** o objeto **"{objetoToDelete?.nome}"**? Esta ação não pode ser desfeita.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Excluir Permanentemente
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Gerenciamento;