
const pool = require('../config/db');

const clienteModel = {

    buscarCliente: async () => {
        const sql = 'SELECT * FROM clientes;';
        const [rows] = await pool.query(sql);
        return rows;
    },

    criarCliente: async (nome, cpf) => {
        const sql = 'INSERT INTO clientes (nome, cpf) VALUES (?,?)';
        const values = [nome, cpf];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    verificarCpf: async (cpf) => {
        const sql = 'SELECT * FROM clientes WHERE cpf = ?;';
        const [rows] = await pool.query(sql, cpf);
        return rows;
    },

    buscarClientePorId: async (id) => {
        const sql = 'SELECT * FROM clientes WHERE id = ?;';
        const values = [id];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    editarCliente: async (id, nome, cpf) => {
        const sql = 'UPDATE clientes SET nome = ?, cpf = ? WHERE id = ?;';
        const values = [nome, cpf, id];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

     excluirCliente: async (id) => {
        const sql = 'DELETE FROM clientes WHERE id = ?;';
        const values = [id];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

};

module.exports = { clienteModel }