const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const app = express();
const port = 3000;

// utilizar um recurso do express
// transforma os dados json em estrutura que o javascript consiga entender
app.use(express.json());

// req = request (requisição)
// res = response (resposta)
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// uma função que é parametro de outra se chama callback
// arrow function simplificação da escrita de uma função
// express vai escutar com muita atenção a rota que definirmos 
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// --------------------- finalizamos a subida do nosso servidor ---------------------

//create database // criando banco de dados
//create table jogos // criando tabela
//insert into jogos (id, nome, genero, classificacao, anoLancamento) values (1, 'The Legend of Zelda: Breath of the Wild', 'Ação/Aventura', 'Livre', 2017); // inserindo dados na tabela
//select * from jogos // buscando todos os dados da tabela

// ==================
// 2. CONEXÃO COM O BANCO DE DADOS
// ==================

// Sequelize forma facilitada de consultar banco de dados pelo código.
// ORM (Object Relational Mapping) mapeamento objeto relacional
// Sequelize é um gerenciador de banco de dados que permite a comunicação entre o código e o banco de dados, sem precisar escrever SQL diretamente. Ele traduz as operações do código em comandos SQL para o banco de dados.

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite'
});

// ==================
// 3. DEFINIÇÃO DOS MODELOS (ENTIDADES)
// ==================

// Tabela de jogos
const Jogos = sequelize.define('Jogos',{
    // colunas
    id: {
      //tipo de dado (string, number ou boolean)
      type: DataTypes.INTEGER,
      // nao permitir ser nulo
      allowNull: false,
      // definindo chave primaria
      primaryKey: true
    },
    nome: {
      type: DataTypes.STRING,
      allowNull: false
    },
    genero: {
      type: DataTypes.STRING,
      allowNull: false
    },
    classificacao: {
      type: DataTypes.STRING,
      allowNull: false
    },
    anoLancamento: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
});

const Clientes = sequelize.define('Clientes', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
  telefone: {
    type: DataTypes.STRING,
    allowNull: false
  }
})

const Emprestimos = sequelize.define('Emprestimos', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
  telefone: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

// =================
// 4. Definir Relacionamentos entre Tabelas
// =================

// Um Cliente pode realizar varios Emprestimo
// hasMany tem muito/ pode muitos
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

// Um Cliente PERTENCE A um Jogo
// Quem pertece é quem tem a chave extrangeira

const emprestimos = [
  { id: 1, id_jogo: 2, id_cliente: 1, data_emprestimo: '2023-01-01', data_devolucao: '2023-01-15' },
  { id: 2, id_jogo: 2, id_cliente: 2, data_emprestimo: '2023-02-01', data_devolucao: '2023-02-15' },
  { id: 3, id_jogo: 3, id_cliente: 3, data_emprestimo: '2023-03-01', data_devolucao: '2023-03-15' }
];

const clientes = [
  { id: 1, id_jogo: 2, nome: 'João', email: 'joao@email.com', telefone: '123456789' },
  { id: 2, nome: 'Maria', email: 'maria@email.com', telefone: '123456789' },
  { id: 3, nome: 'Pedro', email: 'pedro@email.com', telefone: '123456789' }
];

const jogos = [
  { id: 1, nome: 'The Legend of Zelda: Breath of the Wild', genero: 'Ação/Aventura', classificacao: 'Livre', anoLancamento: 2017 },
  { id: 2, nome: 'Super Mario Odyssey', genero: 'Plataforma', classificacao: 'Livre', anoLancamento: 2017 },
  { id: 3, nome: 'Red Dead Redemption 2', genero: 'Ação/Aventura', classificacao: 'Livre', anoLancamento: 2017 },
];

app.get('/jogos', (req, res) => {
  res.json(jogos);
});

app.get('/clientes', (req, res) => {
  res.json(clientes);
});

app.get('/emprestimos', (req, res) => {
  res.json(emprestimos);
}); 

// o que esse endpoint faz?
// A biblioteca deseja consultar quais jogos foram emprestados
app.get('/jogos-emprestados', (req, res) => { 
    // .map olhe todos os objetos do array de emprestimos
    // .find procura uma informação dentro de um array, no caso o id do jogo
    // emprestimo = { id: 1, id_jogo: 1, id_cliente: 1, data_emprestimo: '2023-01-01', data_devolucao: '2023-01-15' },
    // jogos = tabela de jogos com objetos
    // jogo = { id: 1, nome: 'The Legend of Zelda: Breath of the Wild', genero: 'Ação/Aventura', classificacao: 'Livre', anoLancamento: 2017 }
    // armazene em jogosEmprestados o resultado da leitura(map = mapeamento) de todos os emprestimos, e para cada emprestimo,
    //  encontre o jogo correspondente no array de jogos cujo id do jogo seja igual ao id_jogo do emprestimo
    const jogosEmprestados = emprestimos.map(emprestimo => jogos.find(jogo => jogo.id === emprestimo.id_jogo));
    res.json(jogosEmprestados);
})