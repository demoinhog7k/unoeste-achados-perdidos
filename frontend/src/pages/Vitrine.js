// frontend/src/pages/Vitrine.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';

const Vitrine = () => {
  const [achados, setAchados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Função para buscar os objetos do backend
  const fetchAchados = async () => {
    try {
      setLoading(true);
      // Chamada GET para o endpoint do backend
      const response = await axios.get('http://localhost:4000/achados');
      setAchados(response.data); // Assume que o backend retorna um array de objetos
      setError('');
    } catch (err) {
      console.error("Erro ao buscar objetos achados:", err);
      setError('Não foi possível carregar os objetos. Verifique a conexão com o backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAchados();
  }, []); // Executa apenas na montagem do componente

  return (
    <Container>
      <h2 className="mb-4">Objetos Encontrados - Vitrine 🛍️</h2>
      
      {loading && <div className="text-center"><Spinner animation="border" role="status"><span className="visually-hidden">Carregando...</span></Spinner></div>}
      
      {error && <Alert variant="danger">{error}</Alert>}
      
      {!loading && achados.length === 0 && !error && (
        <Alert variant="info">Nenhum objeto encontrado registrado ainda.</Alert>
      )}

      <Row xs={1} md={2} lg={3} className="g-4">
        {achados.map((objeto) => (
          <Col key={objeto.id}>
            <Card>
              {/* Se a urlFoto estiver disponível, exibe a imagem */}
              {objeto.urlFoto && (
                <Card.Img 
                  variant="top" 
                  src={objeto.urlFoto} 
                  alt={objeto.nome} 
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              )}
              <Card.Body>
                {/* Nome do Objeto */}
                <Card.Title>{objeto.nome}</Card.Title>
                
                {/* Tipo do Objeto (assumindo que o backend retorna o nome do tipo) */}
                <Card.Subtitle className="mb-2 text-muted">
                  Tipo: **{objeto.tipoObjeto ? objeto.tipoObjeto.nome : 'Desconhecido'}**
                </Card.Subtitle>
                
                <Card.Text>
                  {/* Local onde foi encontrado */}
                  📍 **Local:** {objeto.localEncontrado}
                  <br />
                  {/* Data em que foi encontrado */}
                  📅 **Data:** {new Date(objeto.dataEncontrado).toLocaleDateString()}
                  <br />
                  {/* Observações */}
                  📝 **Observação:** {objeto.observacoes || 'Nenhuma'}
                  <br />
                  {/* Nome da Pessoa que Encontrou */}
                  👤 **Encontrado por:** {objeto.nomePessoaEncontrou}
                </Card.Text>
                
                <Card.Footer className="text-muted">
                  Status: **Aguardando Retirada**
                </Card.Footer>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Vitrine;