const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 4000;

// Configuração de Middlewares
app.use(cors()); // Permite que o React (porta 3000) acesse este servidor (porta 4000)
app.use(bodyParser.json()); // Permite ler JSON enviado no corpo da requisição

// Conexão com o Banco de Dados MySQL
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // ATENÇÃO: Verifica se o teu usuário é 'root'
    password: '',      // ATENÇÃO: Coloca a tua senha do MySQL aqui, se houver
    database: 'unoeste_achados'
});

db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err);
    } else {
        console.log('Conectado ao MySQL com sucesso!');
    }
});

// --- ENDPOINTS (ROTAS) ---

// 1. Rota para buscar os Tipos de Objetos (para o select do formulário)
app.get('/tiposObjetos', (req, res) => {
    const sql = 'SELECT * FROM tipos_objetos';
    db.query(sql, (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

// 2. Rota para buscar todos os Achados (Vitrine)
app.get('/achados', (req, res) => {
    // Fazemos um JOIN para trazer o nome do tipo em vez de apenas o ID
    const sql = `
        SELECT a.*, t.nome as tipo_nome 
        FROM achados a 
        LEFT JOIN tipos_objetos t ON a.tipo_id = t.id
    `;
    db.query(sql, (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

// 3. Rota para Cadastrar um novo objeto (POST)
app.post('/achados', (req, res) => {
    const { nome_objeto, local_encontrado, data_encontrado, quem_encontrou, foto_url, observacoes, tipo_id } = req.body;
    
    // Validação simples no backend também é importante
    if (!nome_objeto || !local_encontrado || !data_encontrado) {
        return res.status(400).send({ msg: 'Campos obrigatórios faltando.' });
    }

    const sql = `INSERT INTO achados (nome_objeto, local_encontrado, data_encontrado, quem_encontrou, foto_url, observacoes, tipo_id) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    
    db.query(sql, [nome_objeto, local_encontrado, data_encontrado, quem_encontrou, foto_url, observacoes, tipo_id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(201).send({ msg: 'Objeto cadastrado com sucesso!', id: result.insertId });
    });
});

// 4. Rota para Excluir um objeto (DELETE) - Para a tela "O objeto é meu"
app.delete('/achados/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM achados WHERE id = ?';
    
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ msg: 'Registro excluído com sucesso.' });
    });
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});