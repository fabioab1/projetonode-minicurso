import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

//Remover quando publicar em servidor
app.use(cors()); //Senão colocar essa linha não funcionará no nosso servidor local
app.use(express.json());

app.post("/somar", (req, res) => {
    let v1 = req.body.v1;
    let v2 = req.body.v2;
    let soma = Number(v1) + Number(v2);
    res.json({ resultado: soma });
}); //Método para enviar - servidor+porta+caminho -> executar determinada função
/*
Função anônima, função sem nome
Uma função que será executa ao usar a rota '/somar'*/

app.listen(PORT, () => {
    console.log("Servidor iniciado!");
});