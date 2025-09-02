import express from "express"
import conexao from "./app/database/conexao.js"
import CursoController from "./app/controllers/CursoController.js"
const app = express()

app.use(express.json())

// const cursos = [
//     {id: 1, disciplina: 'ADS'},
//     {id: 2, disciplina: 'ADS'},
//     {id: 3, disciplina: 'ADS'},
//     {id: 4, disciplina: 'ADS'}
// ]

function buscarCursosPorId(id) {
    return cursos.filter(curso => curso.id == id)
}

function buscarIndexCurso(id) {
    return cursos.findIndex(curso => curso.id == id)
}

//Criando um rota default (endpoint)
// app.get('/',(req, res)=> {
//      res.send('Hello World Senac')
// }) 

//ROTAS 
app.get('/cursos', CursoController.index)

//Buscando por id 
app.get('/cursos/:id', (req, res) => {
    //res.status(200).send(cursos)
    const { id } = req.params
    const sql = "select * from cursos where id = ?;"
    conexao.query(sql, [id], (error, result) => {
        if (error) {
            console.log(error)
        } else {
            res.status(200).json(result)
        }
    })
})

app.post('/cursos', CursoController.store)

//Deletando por id
app.delete('/cursos/:id', CursoController.delete)
//Update por id
app.put('/cursos/:id', CursoController.update)


export default app

