const {clienteModel} = require('../model/clienteModel');

const clienteController ={


    
    buscaClientes: async (req, res) => {
        try {
            const clientes = await clienteModel.buscarCliente();

            if (clientes.length > 0) {
                res.status(200).json({ message: 'Clientes encontrados', data: clientes });
            } else {
                res.status(404).json({ message: 'Nenhum cliente encontrado' });
            }

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    
    criacaoCliente: async (req, res) => {
        try {
            const { nome, cpf } = req.body;

            console.log(nome, cpf)
            
            if (!nome || nome.length < 3 || !cpf || cpf.length < 11) {
                return res.status(400).json({ message: 'Dados inválidos. Verifique o nome e o CPF.' });
            }

            
            const clienteExiste = await clienteModel.verificarCpf(cpf);
            if (clienteExiste.length >0) {
                return res.status(409).json({ message: 'CPF já cadastrado, tente novamente' });
            }

            
            const resultado = await clienteModel.criarCliente(nome, cpf);

            if (resultado && resultado !== 0) {
              return  res.status(201).json({message: 'Cliente criado com sucesso!', data: resultado});

            } else {
                throw new Error('Ocorreu um erro na criação do cliente');
            }

        } catch (error) {
            console.error(error);
            res.status(500).json({message: 'Ocorreu um erro no servidor.', errorMessage: error.message});

        }
    },

     buscaClientePorId: async (req, res) => {
        try {
            const { id } = req.query;

            if (!id) {
                return res.status(400).json({ message: 'ID do cliente não informado.' });
            }

            const cliente = await clienteModel.buscarClientePorId(id);

            if (cliente.length === 0) {
                return res.status(404).json({ message: 'Cliente não encontrado.' });
            }

            res.status(200).json({ message: 'Cliente encontrado', data: cliente });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    editaCliente: async (req, res) => {
        try {
            const { id } = req.params;
            const { nome, cpf } = req.body;

            if (!id|| !nome || nome.length < 3 || !cpf || cpf.length < 11) {
                return res.status(400).json({ message: 'Dados inválidos. Verifique os campos informados.' });
            }

            const clienteExiste = await clienteModel.buscarClientePorId(id);

            if (clienteExiste.length === 0) {
                return res.status(404).json({ message: 'Cliente não encontrado.' });
            }

            const resultado = await clienteModel.editarCliente(id, nome, cpf);

            if (resultado.affectedRows === 1) {
                res.status(200).json({ message: 'Cliente atualizado com sucesso!' });

            } else {
                throw new Error('Erro ao editar cliente.');
            }

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },

    deletarCliente: async (req, res) => {
        try {
            const { id} = req.params;

            if (!id) {
                return res.status(400).json({ message: 'ID do cliente inválido.' });
            }

            const clienteExiste = await clienteModel.buscarClientePorId(id);
            if (clienteExiste.length === 0) {
                return res.status(404).json({ message: 'Cliente não encontrado.' });
            }

            const resultado = await clienteModel.excluirCliente(id);

            if (resultado.affectedRows === 1) {
                res.status(200).json({ message: 'Cliente excluído com sucesso!' });
            } else {
                throw new Error('Erro ao excluir cliente.');
            }


        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor.', errorMessage: error.message });
        }
    },



};
module.exports = { clienteController};