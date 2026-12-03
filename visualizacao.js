const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');

// ========================================
// 1. CONFIGURAÇÃO DO EXPRESS
// ========================================

const app = express();

app.use(express.json());

const PORT = 3000;

// ========================================
// 2. CONEXÃO COM O BANCO SQLITE
// ========================================
//O Sequelize é uma biblioteca do JavaScript que facilita a comunicação entre uma aplicação Node.js e um banco de dados.

//Ele é um ORM (Object-Relational Mapping), que significa Mapeamento Objeto-Relacional.

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './biblioteca.sqlite',
  logging: console.log,
});

// ========================================
// 3. CRIAÇÃO DOS MODELOS (TABELAS)
// ========================================

// Tabela Clientes
const Clientes = sequelize.define('Clientes', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  telefone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

// Tabela Jogos
const Jogos = sequelize.define('Jogos', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  genero: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  anoLancamento: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  classificacaoIndicativa: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

// Tabela Emprestimo
const Emprestimos = sequelize.define('Emprestimos', {
  dataEmprestimo: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  dataDevolucaoPrevista: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  dataDevolucaoReal: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
});

// ========================================
// 4. RELACIONAMENTOS ENTRE AS TABELAS
// ========================================

Clientes.hasMany(Emprestimos, {
  // nome da chave extrangeira 
  foreignKey: 'id_cliente',
  as: 'emprestimos'
});

// Um Emprestimo PERTENCE A(belongsTo) a um Cliente
Emprestimos.belongsTo(Clientes, {
  foreignKey: 'id_cliente',
  as: 'cliente'
})

// Um Jogo pode estar em vários Emprestimos
Jogos.hasMany(Emprestimos,{
  foreignKey: 'id_jogo',
  as: 'emprestimo'
});

// Um Emprestimo PERTENCE A(belongsTo) um Jogo
Emprestimos.belongsTo(Jogos, {
   foreignKey: 'id_jogo',
   as: 'jogo'
});

// ========================================
// 5. CADASTRO DOS DADOS INICIAIS
// ========================================

async function cadastrarDadosIniciais() {
  const quantidadeClientes = await Clientes.count();

  // Evita cadastrar os mesmos dados toda vez
  // que o servidor for iniciado.
  if (quantidadeClientes === 0) {

    // Cadastrar clientes
    const cliente1 = await Clientes.create({
      nome: 'Ana Souza',
      email: 'ana@example.com',
      telefone: '11999990000',
    });

    const cliente2 = await Clientes.create({
      nome: 'Bruno Lima',
      email: 'bruno@example.com',
      telefone: '11999990001',
    });

    // Cadastrar jogos
    const jogo1 = await Jogos.create({
      nome: 'Catan',
      genero: 'Estratégia',
      anoLancamento: 1995,
      classificacaoIndicativa: '10 anos',
    });

    const jogo2 = await Jogos.create({
      nome: 'Dixit',
      genero: 'Criatividade',
      anoLancamento: 2008,
      classificacaoIndicativa: '8 anos',
    });

    await Jogos.create({
      nome: 'Ticket to Ride',
      genero: 'Estratégia',
      anoLancamento: 2004,
      classificacaoIndicativa: '8 anos',
    });

    // Cadastrar empréstimos
    await Emprestimos.create({
      clienteId: cliente1.id,
      jogoId: jogo1.id,
      dataEmprestimo: '2026-11-25',
      dataDevolucaoPrevista: '2026-12-02',
      dataDevolucaoReal: null,
    });

    await Emprestimos.create({
      clienteId: cliente2.id,
      jogoId: jogo2.id,
      dataEmprestimo: '2026-11-20',
      dataDevolucaoPrevista: '2026-11-27',
      dataDevolucaoReal: '2026-11-26',
    });

    console.log('Dados iniciais cadastrados!');
  }
}

// ========================================
// 6. ROTAS DA API
// ========================================

// Rota inicial
app.get('/', (req, res) => {
  res.json({
    mensagem: 'Bem-vindo à Biblioteca de Jogos!',
    rotas: {
      listarJogos: '/jogos',
      listarClientes: '/clientes',
      listarEmprestimos: '/emprestimos',
      listarEmprestimosAbertos: '/emprestimos/abertos',
    },
  });
});

// ========================================
// 7. CONECTAR AO BANCO E INICIAR SERVIDOR
// ========================================

async function iniciarServidor() {
  try {
    // Testar conexão com o banco
    await sequelize.authenticate();

    console.log('Conectado ao banco SQLite!');

    // Criar tabelas caso não existam
    await sequelize.sync();

    console.log('Tabelas criadas/verificadas!');

    // Inserir dados iniciais
    await cadastrarDadosIniciais();

    // Iniciar servidor
    app.listen(PORT, () => {
      console.log(`Servidor funcionando em http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('Erro ao iniciar aplicação:', error);
  }
}

iniciarServidor();
