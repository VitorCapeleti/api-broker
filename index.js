// Importações das bibliotecas que acabamos de instalar
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

//Banco de dados simulado
const usuariosDB = [
  { id: '1', nome: 'Ana Silva', email: 'ana@email.com' },
  { id: '2', nome: 'Bruno Costa', email: 'bruno@email.com' },
];


// --- 1. O "Contrato" (Schema) ---
// Define a "forma" dos seus dados e quais "perguntas" são permitidas.
// Usamos a sintaxe GQL (GraphQL Query Language) dentro de 'template literals' (crases).
const typeDefs = `#graphql
  # Este é um "tipo" de dado, como um "ingrediente"
  type Usuario {
    id: ID!
    nome: String!
    email: String
  }

  # O tipo 'Query' é o nosso menu de "pratos principais"
  type Query {
    # Um prato que retorna uma lista de TODOS os usuários
    usuarios: [Usuario!]!

    # Um prato que retorna UM usuário específico.
    # Ele exige um "argumento" (id) para funcionar.
    usuario(id: ID!): Usuario
  }
`;
// --- 2. A "Implementação" (Resolvers) ---
// Resolvers são funções que "resolvem" as queries do seu schema.
// A estrutura deste objeto DEVE corresponder à estrutura do 'typeDefs'.
const resolvers = {
  Query: {
    // A "receita" para o prato 'usuarios'
    // Simplesmente retorna nosso banco de dados falso inteiro.
    usuarios: () => {
      console.log('Buscando TODOS os usuários...');
      return usuariosDB;
    },

    // A "receita" para o prato 'usuario(id: ...)'
    // (parent, args, context, info) são os 4 argumentos de todo resolver
    // 'args' contém os argumentos passados na query, como o 'id'
    usuario: (parent, args) => {
      console.log(`Buscando usuário com ID: ${args.id}`);
      
      // ESTA É A LÓGICA DO BANCO DE DADOS
      // No mundo real, aqui você faria: 
      // return db.collection('usuarios').findOne({ _id: args.id })
      return usuariosDB.find(user => user.id === args.id);
    },
  },
};

// --- 3. A Criação do Servidor ---
// Criamos uma nova instância do ApolloServer.
// Passamos para ele o nosso contrato (typeDefs) e a implementação (resolvers).
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// --- 4. Iniciando o Servidor ---
// 'startStandaloneServer' é uma função helper que rapidamente
// inicia um servidor web (baseado em Node.js) pronto para ouvir requisições.
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

// Mensagem de sucesso no console
console.log(`🚀 Servidor pronto em: ${url}`);