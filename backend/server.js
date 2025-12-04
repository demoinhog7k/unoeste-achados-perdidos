require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const BASE_PORT = process.env.PORT || 4001; 

app.use(cors());
app.use(bodyParser.json());

// --- CONFIG UPLOAD ---
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage: storage });
if (!fs.existsSync('./uploads')) fs.mkdirSync('./uploads');
app.use('/uploads', express.static('uploads')); 

// --- CONEXÃO INICIAL (SEM BANCO ESPECÍFICO) ---
// Conectamos apenas ao serviço MySQL primeiro para poder criar o banco se ele não existir
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',      
    password: process.env.DB_PASS || 'root', 
    multipleStatements: true
});

db.connect((err) => {
    if (err) {
        console.error('❌ Erro ao conectar ao MySQL. Verifique se o MySQL está rodando e se a senha no .env está certa.');
        console.error(err);
    } else {
        console.log('--- Conectado ao MySQL! Verificando Banco de Dados... ---');
        criarBancoSeNaoExistir();
    }
});

function criarBancoSeNaoExistir() {
    // 1. Cria o banco de dados se não existir
    db.query('CREATE DATABASE IF NOT EXISTS unoeste_achados', (err) => {
        if (err) throw err;

        // 2. Seleciona o banco para uso
        db.query('USE unoeste_achados', (err) => {
            if (err) throw err;
            console.log('✅ Banco de dados selecionado/criado.');
            
            // 3. Agora que temos banco, chamamos a função das tabelas
            inicializarTabelas();
        });
    });
}

// --- CRIAÇÃO DE TABELAS E DADOS ---
function inicializarTabelas() {
    const setupSql = `
        CREATE TABLE IF NOT EXISTS tipos_objetos (id INT AUTO_INCREMENT PRIMARY KEY, nome VARCHAR(50) NOT NULL);
        CREATE TABLE IF NOT EXISTS achados (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nome_objeto VARCHAR(100) NOT NULL,
            local_encontrado VARCHAR(100) NOT NULL,
            data_encontrado DATE NOT NULL,
            quem_encontrou VARCHAR(100) NOT NULL,
            foto_url VARCHAR(255),
            observacoes TEXT,
            tipo_id INT,
            FOREIGN KEY (tipo_id) REFERENCES tipos_objetos(id)
        );
    `;

    db.query(setupSql, (err) => {
        if (err) {
            console.error('Erro ao criar tabelas:', err);
            return;
        }
        
        // Verifica e popula TIPOS
        db.query('SELECT COUNT(*) as count FROM tipos_objetos', (err, result) => {
            if (!err && result[0].count === 0) {
                db.query("INSERT INTO tipos_objetos (nome) VALUES ('Chaves'), ('Celular'), ('Carteira'), ('Óculos'), ('Mochila'), ('Outro')");
                console.log('✅ Tipos inseridos.');
            }
        });

        // Verifica e popula ACHADOS (Vitrine)
        db.query('SELECT COUNT(*) as count FROM achados', (err, result) => {
            if (!err && result[0].count === 0) {
                console.log('⚠️ Tabela vazia. Inserindo dados de teste...');
                const sqlInsert = `INSERT INTO achados (nome_objeto, local_encontrado, data_encontrado, quem_encontrou, observacoes, tipo_id, foto_url) VALUES ?`;
                const valores = [
                    ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                    ['Carteira de Couro', 'Banheiro Masculino Bloco C', '2025-12-04', 'Marcos Dias', 'Contém documentos (entregue na coordenação).', 3, 'https://images.unsplash.com/photo-1627123424574-181ce5171c98?auto=format&fit=crop&w=400&q=80'],
                     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
                    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
                    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
                    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
                    ['Óculos de Grau RayBan', 'Laboratório de Informática 2', '2025-11-28', 'Fernanda Lima', 'Óculos com armação preta.', 4, 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=400&q=80'],
                    ['Casaco Moletom Cinza', 'Auditório Azaleia', '2025-12-01', 'Equipe de Limpeza', 'Esquecido na última fileira.', 6, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80'],
                    ['Calculadora Científica', 'Sala de Estudos', '2025-12-03', 'Pedro Henrique', 'Marca Casio, modelo fx-82ms.', 6, 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=400&q=80'],
                    ['Fone de Ouvido JBL', 'Bancos do Jardim', '2025-12-04', 'Larissa Manoela', 'Caixinha preta de fone bluetooth.', 6, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80'],
                    ['Mouse Sem Fio', 'Lab Informática 1', '2025-12-02', 'Monitor Tiago', 'Mouse Logitech cinza.', 6, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80'],
                    ['Carregador de Notebook', 'Tomada do Corredor', '2025-12-01', 'Zeladora Maria', 'Fonte de Dell original.', 6, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80'],
                    ['Apostila de Direito', 'Xerox do Bloco C', '2025-12-03', 'Aluno Anônimo', 'Encadernação preta.', 6, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80'],
                    ['Boné New Era', 'Arquibancada Ginásio', '2025-12-05', 'Treinador Cláudio', 'Boné preto básico.', 6, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=400&q=80'],
                    ['Guarda-Chuva Preto', 'Entrada da Portaria 1', '2025-12-02', 'Porteiro José', 'Esquecido no dia de chuva.', 6, 'https://images.unsplash.com/photo-1515649987019-277c0dc54316?auto=format&fit=crop&w=400&q=80']
                ];
                db.query(sqlInsert, [valores], (err) => {
                    if (err) console.error(err);
                    else console.log('✅ Dados de teste inseridos!');
                });
            }
        });
    });
}

// --- ROTAS (Endpoints) ---
app.get('/tiposObjetos', (req, res) => {
    db.query('SELECT * FROM tipos_objetos', (err, r) => err ? res.status(500).send(err) : res.json(r));
});

app.get('/achados', (req, res) => {
    db.query('SELECT a.*, t.nome as tipo_nome FROM achados a LEFT JOIN tipos_objetos t ON a.tipo_id = t.id', (err, r) => err ? res.status(500).send(err) : res.json(r));
});

app.post('/achados', upload.single('imagem'), (req, res) => {
    const { nome_objeto, local_encontrado, data_encontrado, quem_encontrou, observacoes, tipo_id } = req.body;
    const portaAtual = server.address().port; 
    const foto_url = req.file ? `http://localhost:${portaAtual}/uploads/${req.file.filename}` : '';
    const sql = `INSERT INTO achados (nome_objeto, local_encontrado, data_encontrado, quem_encontrou, foto_url, observacoes, tipo_id) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    db.query(sql, [nome_objeto, local_encontrado, data_encontrado, quem_encontrou, foto_url, observacoes, tipo_id], (err) => {
        if (err) return res.status(500).send(err);
        res.status(201).send({ msg: 'Sucesso!' });
    });
});

app.delete('/achados/:id', (req, res) => {
    db.query('DELETE FROM achados WHERE id = ?', [req.params.id], (err) => {
        if (err) return res.status(500).send(err);
        res.send({ msg: 'Excluído.' });
    });
});

// --- LÓGICA DE PORTAS ---
let server;
const startServer = (port) => {
    server = app.listen(port, () => {
        console.log(`🚀 Servidor rodando em: http://localhost:${port}`);

    });
    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.log(`❌ Porta ${port} ocupada. Tentando ${port + 1}...`);
            startServer(port + 1);
        }
    });
};
startServer(BASE_PORT);