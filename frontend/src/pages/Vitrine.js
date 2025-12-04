import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, Container, Row, Col, Badge, Alert, Form, Pagination, Spinner } from 'react-bootstrap';

export default function Vitrine() {
  // ESTADOS (Variáveis)
  const [achados, setAchados] = useState([]);
  const [busca, setBusca] = useState('');
  const [paginaAtual, setPaginaAtual] = useState(1);
  
  // Novos estados para as otimizações
  const [loading, setLoading] = useState(true); // Começa carregando
  const [filtroTipo, setFiltroTipo] = useState(''); // Filtro de categoria
  const [tipos, setTipos] = useState([]); // Lista para o dropdown

  const itensPorPagina = 12;

  // BUSCA DADOS AO CARREGAR A TELA
  useEffect(() => {
    setLoading(true);
    
    // 1. Busca os Objetos
    axios.get('http://localhost:4001/achados')
      .then(response => {
        setAchados(response.data);
        setLoading(false); 
      })
      .catch(error => {
        console.error("Erro:", error);
        setLoading(false);
      });

    // 2. Busca os Tipos (para o filtro)
    axios.get('http://localhost:4001/tiposObjetos')
      .then(res => setTipos(res.data))
      .catch(err => console.error(err));
  }, []);

  // LÓGICA DE FILTRAGEM (Nome + Categoria)
  const achadosFiltrados = achados.filter((item) => {
    const nomeMatch = item.nome_objeto.toLowerCase().includes(busca.toLowerCase());
    const tipoMatch = filtroTipo === '' || item.tipo_nome === filtroTipo;
    return nomeMatch && tipoMatch;
  });

  // LÓGICA DE PAGINAÇÃO
  const indexUltimoItem = paginaAtual * itensPorPagina;
  const indexPrimeiroItem = indexUltimoItem - itensPorPagina;
  const itensAtuais = achadosFiltrados.slice(indexPrimeiroItem, indexUltimoItem);
  const totalPaginas = Math.ceil(achadosFiltrados.length / itensPorPagina);

  const mudarPagina = (numero) => setPaginaAtual(numero);

  return (
    <Container className="mt-4">
      <h2 className="mb-4 text-center">Objetos Encontrados - Vitrine 🛍️</h2>
      
      {/* ÁREA DE BUSCA E FILTRO */}
      <Row className="mb-4">
        <Col md={8} className="mb-2">
            <Form.Control 
              type="text" 
              placeholder="🔎 Pesquisar por nome (ex: mochila, chaves...)" 
              value={busca}
              onChange={(e) => {
                  setBusca(e.target.value);
                  setPaginaAtual(1);
              }}
              className="shadow-sm"
            />
        </Col>
        <Col md={4}>
            <Form.Select 
                className="shadow-sm"
                value={filtroTipo} 
                onChange={(e) => {
                    setFiltroTipo(e.target.value);
                    setPaginaAtual(1);
                }}
            >
                <option value="">Todas as Categorias</option>
                {tipos.map(t => (
                    <option key={t.id} value={t.nome}>{t.nome}</option>
                ))}
            </Form.Select>
        </Col>
      </Row>

      {/* LÓGICA DE EXIBIÇÃO: CARREGANDO vs LISTA */}
      {loading ? (
        <div className="text-center my-5">
            <Spinner animation="border" role="status" variant="primary">
                <span className="visually-hidden">Carregando...</span>
            </Spinner>
            <p className="mt-2 text-muted">Buscando objetos...</p>
        </div>
      ) : (
        <>
            {achadosFiltrados.length === 0 ? (
                <Alert variant="warning" className="text-center">
                Nenhum objeto encontrado com esses filtros.
                </Alert>
            ) : (
                <Row>
                {itensAtuais.map((item) => (
                    <Col key={item.id} md={4} className="mb-4">
                    <Card className="h-100 shadow-sm border-0">
                        <div style={{ height: '200px', overflow: 'hidden' }}>
                            <Card.Img 
                                variant="top" 
                                src={item.foto_url || 'https://via.placeholder.com/300x200?text=Sem+Foto'} 
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                            />
                        </div>
                        <Card.Body>
                        <Card.Title className="d-flex justify-content-between align-items-center">
                            {item.nome_objeto}
                            <Badge bg="secondary" style={{fontSize: '0.7em'}}>{item.tipo_nome}</Badge>
                        </Card.Title>
                        <Card.Text className="mt-3">
                            <strong>📍 Local:</strong> {item.local_encontrado}<br/>
                            <strong>📅 Data:</strong> {new Date(item.data_encontrado).toLocaleDateString()}<br/>
                        </Card.Text>
                        </Card.Body>
                        <Card.Footer className="bg-white">
                            <small className="text-success fw-bold">● Aguardando dono</small>
                        </Card.Footer>
                    </Card>
                    </Col>
                ))}
                </Row>
            )}

            {/* PAGINAÇÃO */}
            {totalPaginas > 1 && (
                <div className="d-flex justify-content-center mt-4 mb-5">
                <Pagination>
                    <Pagination.First onClick={() => mudarPagina(1)} disabled={paginaAtual === 1} />
                    <Pagination.Prev onClick={() => mudarPagina(paginaAtual - 1)} disabled={paginaAtual === 1} />
                    {[...Array(totalPaginas)].map((_, index) => (
                    <Pagination.Item key={index + 1} active={index + 1 === paginaAtual} onClick={() => mudarPagina(index + 1)}>
                        {index + 1}
                    </Pagination.Item>
                    ))}
                    <Pagination.Next onClick={() => mudarPagina(paginaAtual + 1)} disabled={paginaAtual === totalPaginas} />
                    <Pagination.Last onClick={() => mudarPagina(totalPaginas)} disabled={paginaAtual === totalPaginas} />
                </Pagination>
                </div>
            )}
        </>
      )}
    </Container>
  );
}