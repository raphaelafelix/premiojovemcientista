require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/gerar-plano", async (req, res) => {
  try {
    const { tarefa } = req.body;

    const prompt = `
Você é um assistente educacional especializado em alunos com TEA.

Sua função é:
- dividir tarefas complexas em pequenas etapas;
- usar linguagem simples;
- evitar excesso de informação;
- criar checklist organizado;
- sugerir tempo estimado para cada etapa;
- incentivar autonomia.

Tarefa:
"${tarefa}"

Responda neste formato:

1. Objetivo
2. Passo a passo
3. Tempo sugerido
4. Dica de organização
`;

    const resposta = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "Você ajuda estudantes neurodivergentes a organizarem tarefas."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.5
    });

    res.json({
      resultado: resposta.choices[0].message.content
    });
  } catch (erro) {
    console.error(erro);
    res.status(500).json({
      erro: "Erro ao gerar planejamento."
    });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});