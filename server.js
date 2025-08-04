import express from "express";
import supabase from "supabaseConecction.js";

const app = express()
app.use(express.json())

const usuarios = []

app.post('/usuarios', (req, res) => {
    console.log(req.body)
    usuarios.push(req.body) // Adiciona o usuário ao array

    
    res. status(201).json(req.body) // Define o status de resposta como 201 Created
})




app.get('/usuarios', (req,res)=> {
    //res.send('Foi')
    res.json(usuarios)  // Retorna o array de usuários
})


app.listen(3000)