import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button, Alert, Container, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Cadastro() {
  const navigate = useNavigate();
  const [tipos, setTipos] = useState([]);
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false); // Para evitar clique duplo
  
  const [nome, setNome] = useState('');
  const [local, setLocal] = useState('');
  const [data, setData] = useState('');
  const [quem, setQuem] = useState('');
  const [obs, setObs] = useState('');
  const [tipoId, setTipoId] = useState('');
  const [arquivo, setArquivo] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:4001/tiposObjetos')
      .then(res => setTipos(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro('');

    // 1. Validação de Campos Vazios
    if (!nome || !local || !data || !quem || !tipoId) {
      setErro("Preencha os campos obrigatórios (*)");
      return;
    }

    // 2. Validação de Data Futura
    const dataSelecionada = new Date(data);
    const hoje = new Date();
    // Zeramos as horas para comparar apenas o dia
    hoje.setHours(0,0,0,0); 
    
    // Adicionamos a compensação do fuso horário para evitar bugs de "ontem"
    const dataSelecionadaAjustada = new Date(dataSelecionada.getTime() + dataSelecionada.getTimezoneOffset() * 60000);

    if (dataSelecionadaAjustada > hoje) {
        setErro("Erro: Você não pode registrar um objeto encontrado no futuro!");
        return;
    }

    setEnviando(true); // Bloqueia o botão

    const formData = new FormData();
    formData.append('nome_objeto', nome);
    formData.append('local_encontrado', local);
    formData.append('data_encontrado', data);
    formData.append('quem_encontrou', quem);
    formData.append('observacoes', obs);
    formData.append('tipo_id', tipoId);
    
    if (arquivo) {
      formData.append('imagem', arquivo);
    }

    axios.post('http://localhost:4001/achados', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    .then(() => {
        alert("Objeto cadastrado com sucesso!");
        navigate('/');
    })
    .catch(err => {
        console.error(err);
        setErro("Erro ao cadastrar.");
        setEnviando(false); // Libera o botão se der erro
    });
  };

  return (
    <Container className="mt-4">
      <Card className="p-4 shadow-sm">
        <h2 className="mb-4">Registrar Objeto</h2>
        {erro && <Alert variant="danger">{erro}</Alert>}
        
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Nome do Objeto *</Form.Label>
            <Form.Control type="text" value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex: Garrafa Azul" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Local *</Form.Label>
            <Form.Control type="text" value={local} onChange={e => setLocal(e.target.value)} />
          </Form.Group>

          <div className="row">
            <div className="col-md-6">
                <Form.Group className="mb-3">
                    <Form.Label>Data *</Form.Label>
                    <Form.Control 
                        type="date" 
                        value={data} 
                        onChange={e => setData(e.target.value)} 
                        // Trava datas futuras no calendário
                        max={new Date().toISOString().split("T")[0]} 
                        
                        // --- AQUI ESTÁ A NOVA FUNÇÃO ---
                        onClick={(e) => {
                            try {
                                e.target.showPicker(); // Força abrir o calendário
                            } catch (error) {
                                // Ignora se o navegador não suportar
                            }
                        }}
                        style={{ cursor: 'pointer' }} 
                    />
                </Form.Group>
            </div>
            <div className="col-md-6">
                <Form.Group className="mb-3">
                    <Form.Label>Tipo *</Form.Label>
                    <Form.Select value={tipoId} onChange={e => setTipoId(e.target.value)}>
                        <option value="">Selecione...</option>
                        {tipos.map(t => (
                            <option key={t.id} value={t.id}>{t.nome}</option>
                        ))}
                    </Form.Select>
                </Form.Group>
            </div>
          </div>

          <Form.Group className="mb-3">
              <Form.Label>Quem encontrou? *</Form.Label>
              <Form.Control type="text" value={quem} onChange={e => setQuem(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
              <Form.Label>Foto do Objeto</Form.Label>
              <Form.Control type="file" onChange={(e) => setArquivo(e.target.files[0])} />
          </Form.Group>

          <Form.Group className="mb-3">
              <Form.Label>Observações</Form.Label>
              <Form.Control as="textarea" rows={3} value={obs} onChange={e => setObs(e.target.value)} />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100" disabled={enviando}>
            {enviando ? 'Enviando...' : 'Cadastrar'}
          </Button>
        </Form>
      </Card>
    </Container>
  );
}