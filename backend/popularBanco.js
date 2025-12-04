// backend/popularBanco.js
require('dotenv').config(); // <--- Adicionamos isto para ler o arquivo .env
const mysql = require('mysql2');

// 1. Configuração da Conexão (Agora pega do .env, igual ao server.js)
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',      
    password: process.env.DB_PASS || 'root', 
    database: process.env.DB_NAME || 'unoeste_achados'
});

// 2. Lista de Objetos para Inserir
const objetosParaInserir = [
    ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
    ['Carteira de Couro', 'Banheiro Masculino Bloco C', '2025-12-04', 'Marcos Dias', 'Contém documentos (entregue na coordenação).', 3, 'https://images.unsplash.com/photo-1627123424574-181ce5171c98?auto=format&fit=crop&w=400&q=80'],
    ['Óculos de Grau RayBan', 'Laboratório de Informática 2', '2025-11-28', 'Fernanda Lima', 'Óculos com armação preta.', 4, 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=400&q=80'],
    ['Casaco Moletom Cinza', 'Auditório Azaleia', '2025-12-01', 'Equipe de Limpeza', 'Esquecido na última fileira.', 6, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80'],
    ['Calculadora Científica', 'Sala de Estudos', '2025-12-03', 'Pedro Henrique', 'Marca Casio, modelo fx-82ms.', 6, 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=400&q=80'],
    ['Fone de Ouvido JBL', 'Bancos do Jardim', '2025-12-04', 'Larissa Manoela', 'Caixinha preta de fone bluetooth.', 6, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80'],
    ['Mouse Sem Fio', 'Lab Informática 1', '2025-12-02', 'Monitor Tiago', 'Mouse Logitech cinza.', 6, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80'],
    ['Carregador de Notebook', 'Tomada do Corredor', '2025-12-01', 'Zeladora Maria', 'Fonte de Dell original.', 6, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80'],
    ['Apostila de Direito', 'Xerox do Bloco C', '2025-12-03', 'Aluno Anônimo', 'Encadernação preta.', 6, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80'],
    ['Boné New Era', 'Arquibancada Ginásio', '2025-12-05', 'Treinador Cláudio', 'Boné preto básico.', 6, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=400&q=80'],
    ['Guarda-Chuva Preto', 'Entrada da Portaria 1', '2025-12-02', 'Porteiro José', 'Esquecido no dia de chuva.', 6, 'https://images.unsplash.com/photo-1515649987019-277c0dc54316?auto=format&fit=crop&w=400&q=80'],
     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
    ['Carteira de Couro', 'Banheiro Masculino Bloco C', '2025-12-04', 'Marcos Dias', 'Contém documentos (entregue na coordenação).', 3, 'https://images.unsplash.com/photo-1627123424574-181ce5171c98?auto=format&fit=crop&w=400&q=80'],
    ['Óculos de Grau RayBan', 'Laboratório de Informática 2', '2025-11-28', 'Fernanda Lima', 'Óculos com armação preta.', 4, 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=400&q=80'],
    ['Casaco Moletom Cinza', 'Auditório Azaleia', '2025-12-01', 'Equipe de Limpeza', 'Esquecido na última fileira.', 6, 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80'],
    ['Calculadora Científica', 'Sala de Estudos', '2025-12-03', 'Pedro Henrique', 'Marca Casio, modelo fx-82ms.', 6, 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=400&q=80'],
    ['Fone de Ouvido JBL', 'Bancos do Jardim', '2025-12-04', 'Larissa Manoela', 'Caixinha preta de fone bluetooth.', 6, 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80'],
    ['Mouse Sem Fio', 'Lab Informática 1', '2025-12-02', 'Monitor Tiago', 'Mouse Logitech cinza.', 6, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80'],
    ['Carregador de Notebook', 'Tomada do Corredor', '2025-12-01', 'Zeladora Maria', 'Fonte de Dell original.', 6, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80'],
    ['Apostila de Direito', 'Xerox do Bloco C', '2025-12-03', 'Aluno Anônimo', 'Encadernação preta.', 6, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80'],
    ['Boné New Era', 'Arquibancada Ginásio', '2025-12-05', 'Treinador Cláudio', 'Boné preto básico.', 6, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=400&q=80'],
    ['Guarda-Chuva Preto', 'Entrada da Portaria 1', '2025-12-02', 'Porteiro José', 'Esquecido no dia de chuva.', 6, 'https://images.unsplash.com/photo-1515649987019-277c0dc54316?auto=format&fit=crop&w=400&q=80'],
     ['Mochila Preta Dell', 'Biblioteca Piso 2', '2025-12-01', 'Ana Maria', 'Mochila com um caderno dentro.', 5, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80'],
    ['Iphone 12 Branco', 'Cantina do Bloco B', '2025-12-04', 'João Silva', 'Estava em cima da mesa, bloqueado.', 2, 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=400&q=80'],
    ['Chave de Honda Civic', 'Estacionamento Principal', '2025-12-03', 'Segurança Carlos', 'Chave com chaveiro do Homem de Ferro.', 1, 'https://images.unsplash.com/photo-1627453004456-9a25b293809b?auto=format&fit=crop&w=400&q=80'],
    ['Garrafa Térmica Stanley', 'Sala 304 - Bloco A', '2025-12-02', 'Prof. Ricardo', 'Garrafa azul escura esquecida na primeira carteira.', 6, 'https://images.unsplash.com/photo-1602143407151-0111d19b33e7?auto=format&fit=crop&w=400&q=80'],
    ['Carteira de Couro', 'Banheiro Masculino Bloco C', '2025-12-04', 'Marcos Dias', 'Contém documentos (entregue na coordenação).', 3, 'https://images.unsplash.com/photo-1627123424574-181ce5171c98?auto=format&fit=crop&w=400&q=80'],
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

// 3. Conectar e Executar
db.connect((err) => {
    if (err) {
        console.error('Erro ao conectar:', err);
        return;
    }
    console.log('--- Conectado ao MySQL! Resetando tabela... ---');

    // Passo A: Limpar a tabela (TRUNCATE) - ISSO APAGA TUDO!
    db.query('TRUNCATE TABLE achados', (err) => {
        if (err) {
            console.error('Erro ao limpar tabela:', err);
            db.end();
            return;
        }
        console.log('1. Tabela limpa com sucesso (TRUNCATE).');

        // Passo B: Inserir todos os itens
        const sqlInsert = `INSERT INTO achados (nome_objeto, local_encontrado, data_encontrado, quem_encontrou, observacoes, tipo_id, foto_url) VALUES ?`;
        
        db.query(sqlInsert, [objetosParaInserir], (err, result) => {
            if (err) {
                console.error('Erro ao inserir dados:', err);
            } else {
                console.log(`2. Sucesso! ${result.affectedRows} objetos foram restaurados.`);
            }
            db.end(); // Fecha a conexão
        });
    });
});