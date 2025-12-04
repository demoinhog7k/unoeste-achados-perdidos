// frontend/src/pages/Cadastro.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container, Row, Col, Alert, Card } from 'react-bootstrap';

// Estado inicial do formulário
const initialFormData = {
  nome: '',
  localEncontrado: '',
  dataEncontrado: '',
  nomePessoaEncontrou: '',
  urlFoto: '',
  observacoes: '',
  idTipoObjeto: '' // ID do tipo de objeto
};

const Cadastro = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [tiposObjetos, setTiposObjetos] = useState([]);
  const [errors, setErrors] = useState({});
  const [submissionError, setSubmissionError] = useState('');

  const navigate = useNavigate(); // Hook para redirecionar o usuário

  // 1. Buscar os tipos de objetos
  useEffect(() => {
    const fetchTiposObjetos = async () => {
      try {
        // Chamada GET para o endpoint de tipos de objetos
        const response = await axios.get('http://localhost:4000/tiposObjetos');
        setTiposObjetos(response.data);
      } catch (err) {
        console.error("Erro ao buscar tipos de objetos:", err);
        setSubmissionError('Não foi possível carregar os tipos de objetos.');
      }
    };
    fetchTiposObjetos();
  }, []);

  // 2. Função de Validação
  const validate = () => {
    let newErrors = {};
    let isValid = true;
    
    // Lista de campos obrigatórios (Observações é opcional)
    const requiredFields = [
      'nome', 'localEncontrado', 'dataEncontrado', 
      'nomePessoaEncontrou', 'urlFoto', 'idTipoObjeto'
    ];

    requiredFields.forEach(field => {
      if (!formData[field] || formData[field].trim() === '') {
        newErrors[field] = 'Este campo é obrigatório!';
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  // 3. Função de manipulação de mudança no formulário
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpar o erro quando o usuário começa a digitar no campo
    if (errors[name]) {
        setErrors(prev => ({
            ...prev,
            [name]: ''
        }));
    }
  };

  // 4. Função de Submissão do Formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionError('');

    // **Validação antes da submissão**
    if (!validate()) {
      alert('Por favor, preencha todos os campos obrigatórios corretamente!');
      return; // Interrompe a submissão
    }

    try {
      // Ajuste para garantir que idTipoObjeto seja um número
      const payload = {
          ...formData,
          idTipoObjeto: parseInt(formData.idTipoObjeto)
      };
      
      // Chamada POST para o endpoint de achados
      await axios.post('http://localhost:4000/achados', payload);
      
      alert('Objeto cadastrado com sucesso!');
      
      // **Após o cadastro, exibe a vitrine (redireciona)**
      navigate('/');
      
    } catch (err) {
      console.error("Erro ao cadastrar objeto:", err);
      // Exibe a mensagem de erro que veio do backend ou uma padrão
      setSubmissionError('Erro ao cadastrar objeto. Tente novamente. (Detalhe: ' + (err.response?.data?.message || err.message) + ')');
    }
  };

  return (
    <Container>
      <h2 className="mb-4">Registrar um Objeto Encontrado 📋</h2>
      <Card className="p-4">
        {submissionError && <Alert variant="danger">{submissionError}</Alert>}
        
        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={6}>
              {/* Nome do Objeto */}
              <Form.Group controlId="nome">
                <Form.Label>Nome do objeto*</Form.Label>
                <Form.Control 
                  type="text"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  isInvalid={!!errors.nome}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.nome}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              {/* Tipo do Objeto (Select) */}
              <Form.Group controlId="idTipoObjeto">
                <Form.Label>Escolha o tipo do objeto*</Form.Label>
                <Form.Select 
                  name="idTipoObjeto"
                  value={formData.idTipoObjeto}
                  onChange={handleChange}
                  isInvalid={!!errors.idTipoObjeto}
                >
                  <option value="">Selecione...</option>
                  {tiposObjetos.map(tipo => (
                    <option key={tipo.id} value={tipo.id}>
                      {tipo.nome}
                    </option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errors.idTipoObjeto}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              {/* Local Onde Foi Encontrado */}
              <Form.Group controlId="localEncontrado">
                <Form.Label>Local onde foi encontrado*</Form.Label>
                <Form.Control 
                  type="text"
                  name="localEncontrado"
                  value={formData.localEncontrado}
                  onChange={handleChange}
                  isInvalid={!!errors.localEncontrado}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.localEncontrado}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              {/* Data em que foi encontrado */}
              <Form.Group controlId="dataEncontrado">
                <Form.Label>Data em que o objeto foi encontrado*</Form.Label>
                <Form.Control 
                  type="date" // Input type date
                  name="dataEncontrado"
                  value={formData.dataEncontrado}
                  onChange={handleChange}
                  isInvalid={!!errors.dataEncontrado}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.dataEncontrado}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          
          <Row className="mb-3">
             <Col md={6}>
              {/* Nome da Pessoa que Encontrou */}
              <Form.Group controlId="nomePessoaEncontrou">
                <Form.Label>Nome da pessoa que o encontrou*</Form.Label>
                <Form.Control 
                  type="text"
                  name="nomePessoaEncontrou"
                  value={formData.nomePessoaEncontrou}
                  onChange={handleChange}
                  isInvalid={!!errors.nomePessoaEncontrou}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.nomePessoaEncontrou}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              {/* URL da Foto do Objeto */}
              <Form.Group controlId="urlFoto">
                <Form.Label>URL da foto do objeto*</Form.Label>
                <Form.Control 
                  type="url" // Input type URL para melhor validação do navegador
                  name="urlFoto"
                  value={formData.urlFoto}
                  onChange={handleChange}
                  isInvalid={!!errors.urlFoto}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.urlFoto}
                </Form.Control.Feedback>
                <Form.Text className="text-muted">
                  Use uma URL de imagem válida (ex: https://...).
                </Form.Text>
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-4">
            <Col>
              {/* Observações (Campo opcional) */}
              <Form.Group controlId="observacoes">
                <Form.Label>Observações</Form.Label>
                <Form.Control 
                  as="textarea"
                  rows={3}
                  name="observacoes"
                  value={formData.observacoes}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <Button variant="success" type="submit" size="lg">
            Registrar Objeto 💾
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Cadastro;