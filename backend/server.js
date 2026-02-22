const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 ROTA 1 - Mostrar produtos
app.get('/produtos', (req, res) => {
    db.query('SELECT * FROM guilherme_produtos', (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(results);
    });
});

// 🔹 ROTA 2 - Cadastrar produto
app.post('/produtos', (req, res) => {
    const { nome, preco, descricao } = req.body;

    const sql = 'INSERT INTO guilherme_produtos (nome, preco, descricao) VALUES (?, ?, ?)';
    db.query(sql, [nome, preco, descricao], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json({ message: 'Produto cadastrado com sucesso!' });
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});