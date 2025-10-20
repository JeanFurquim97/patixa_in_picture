import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Servir as imagens diretamente
app.use("/imagens", express.static(path.join(__dirname, "public/imagens")));

// Ler os nomes dos arquivos da pasta
const imagensPath = path.join(__dirname, "public/imagens");
const imagens = fs.readdirSync(imagensPath).filter(file => /\.(jpg|jpeg|png|gif)$/i.test(file));

// Endpoint principal
app.get("/foto", (req, res) => {
  if (imagens.length === 0) {
    return res.status(404).json({ erro: "Nenhuma imagem encontrada" });
  }

  const imagemAleatoria = imagens[Math.floor(Math.random() * imagens.length)];
  const url = `${req.protocol}://${req.get("host")}/imagens/${imagemAleatoria}`;
  
  res.json({ imagem: url });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
