const express = require('express');
const clienteRoutes = express.Router();

const { clienteController } = require('../controller/clienteController');


clienteRoutes.get('/clientes', clienteController.buscaClientes);
clienteRoutes.post('/clientes', clienteController.criacaoCliente);
clienteRoutes.get('/clientes/id', clienteController.buscaClientePorId);
clienteRoutes.put('/clientes/:id', clienteController.editaCliente);
clienteRoutes.delete('/clientes/:id', clienteController.deletarCliente);

module.exports = { clienteRoutes };


