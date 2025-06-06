import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { MongoClient } from "mongodb";
import path from "path";
import { fileURLToPath } from "url";
//const { ObjectId } = require("mongodb");

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: "./.env" }); // Carrega as variáveis do .env
console.log("Mongo URI carregada:", process.env.MONGO_URI); // Testando se a variável está sendo lida corretamenteconst app = express();

const app = express(); // 🔥 Certifique-se de que esta linha existe!

app.use(cors());
app.use(express.json());

const uri = process.env.MONGO_URI; // Agora pegamos a URI do .env
const client = new MongoClient(uri);

let db;

async function conectar() {
  try {
    await client.connect();
    db = client.db("culturaPlay"); // 🔥 Certifique-se de que este nome está correto!
    console.log("✅ MongoDB conectado!");
    
    // Testa o nome do banco para garantir que a conexão está funcionando
    console.log("Banco de dados:", db.databaseName);

    // 🔥 Só inicia o servidor após conectar ao banco!
    app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
  } catch (e) {
    console.error("❌ Erro ao conectar ao MongoDB:", e);
  }
}


conectar();

//CRIANDO EVENTOS E TRAZENDO NUMA ROTA COM O VERBO POST, FAZENDO UMA REQUISIÇÃO  DO FRONTEND PARA O BACKEND
//uma rota POST /criar-evento para processar os dados enviados pelo frontend:

/*✔️ Frontend não acessa client diretamente ✔️ Usa fetch() para enviar dados ao backend ✔️ Backend processa requisição e salva no MongoDB

Agora é só testar! 🚀🔥 Caso tenha problemas, me conte o erro exato que aparece no console! 😊*/
app.post("/criar-evento", async (req, res) => {
  try {
    const eventos = db.collection("eventos");
    await eventos.insertOne(req.body);
    res.json({ success: true, message: "✅ Evento criado com sucesso!" });
  } catch (error) {
    console.error("Erro ao criar evento:", error);
    res.json({ success: false, message: "❌ Erro ao criar evento." });
  }
});

//PEGAR OS DADOS DE EVENTOS E TRAZE-LOS EM UMA LISTA
// 🔥 Permitir que arquivos estáticos sejam acessados
// 🔥 Agora `__dirname` está definido corretamente!
app.get("/eventos", async (req, res) => {
  try {
    if (!db) {
      return res
        .status(500)
        .json({ message: "Erro: Banco de dados não conectado." });
    }

    const eventos = db.collection("eventos");
    const lista = await eventos.find().toArray();

    res.json(lista);
  } catch (error) {
    console.error("Erro ao buscar eventos:", error);
    res.status(500).json({ message: "Erro ao recuperar eventos." });
  }
});


//EDITAR EVENTOS 
app.put("/eventos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("🔎 Recebendo ID para atualização:", id); // 🔥 Teste no console

    const eventos = db.collection("eventos");

    const resultado = await eventos.updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );

    if (resultado.modifiedCount === 0) {
      return res.status(404).json({ message: "Evento não encontrado." });
    }

    res.json({ message: "✅ Evento atualizado com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao atualizar evento:", error);
    res.status(500).json({ message: "Erro ao atualizar evento." });
  }
});


//DELETAR EVENTOS
app.delete("/eventos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log("🗑️ Tentando excluir ID:", id); // 🔥 Teste no console

    const eventos = db.collection("eventos");

    const resultado = await eventos.deleteOne({ _id: new ObjectId(id) });

    if (resultado.deletedCount === 0) {
      return res.status(404).json({ message: "Evento não encontrado." });
    }

    res.json({ message: "✅ Evento excluído com sucesso!" });
  } catch (error) {
    console.error("❌ Erro ao excluir evento:", error);
    res.status(500).json({ message: "Erro ao excluir evento." });
  }
});




app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
