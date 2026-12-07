
// Atividade — Clínica Veterinária

const express = require('express');

const app = express();
app.use(express.json());

const PORT = 3000;

// Array de tutores
const tutores = [
  {
    id: 1,
    nome: 'Mariana Souza',
    email: 'mariana@example.com',
    telefone: '11988880000',
  },
  {
    id: 2,
    nome: 'Pedro Lima',
    email: 'pedro@example.com',
    telefone: '11988880001',
  },
];

// Array de animais
const animais = [
  {
    id: 1,
    nome: 'Rex',
    especie: 'Cachorro',
    raca: 'Labrador',
    idade: 5,
  },
  {
    id: 2,
    nome: 'Mimi',
    especie: 'Gato',
    raca: 'Siamês',
    idade: 3,
  },
  {
    id: 3,
    nome: 'Thor',
    especie: 'Cachorro',
    raca: 'Poodle',
    idade: 2,
  },
];

// Array de consultas
const consultas = [
  {
    id: 1,
    tutorId: 1,
    animalId: 1,
    data: '2026-12-02',
    horario: '09:00',
    motivo: 'Vacinação',
    status: 'agendada',
  },
  {
    id: 2,
    tutorId: 2,
    animalId: 2,
    data: '2026-12-01',
    horario: '14:00',
    motivo: 'Consulta de rotina',
    status: 'realizada',
  },
  {
    id: 3,
    tutorId: 1,
    animalId: 3,
    data: '2026-12-03',
    horario: '10:30',
    motivo: 'Avaliação',
    status: 'agendada',
  },
];

// Rota inicial
app.get('/', (req, res) => {
  res.json({
    mensagem: 'Bem-vindo à Clínica Veterinária!',
    rotas: {
      listarTutores: '/tutores',
      listarAnimais: '/animais',
      listarConsultas: '/consultas',
      listarConsultasAgendadas: '/consultas/agendadas',
    },
  });
});

// Listar todos os tutores
app.get('/tutores', (req, res) => {
  res.json(tutores);
});

// Listar todos os animais
app.get('/animais', (req, res) => {
  res.json(animais);
});

// Listar todas as consultas
app.get('/consultas', (req, res) => {
  const resultado = consultas.map((consulta) => {
    const tutor = tutores.find(
      (tutor) => tutor.id === consulta.tutorId
    );

    const animal = animais.find(
      (animal) => animal.id === consulta.animalId
    );

    return {
      ...consulta,
      tutor,
      animal,
    };
  });

  res.json(resultado);
});

// Listar consultas ainda agendadas
app.get('/consultas/agendadas', (req, res) => {
  const resultado = consultas.filter(
    (consulta) => consulta.status === 'agendada'
  );

  res.json(resultado);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor funcionando em http://localhost:${PORT}`);
});
