import conexao from '../database/conexao.js'

class CursoRepository {
    findAll() {
        const sql = "SELECT * FROM cursos;"
        return new Promise((resolve, reject) => {
            conexao.query(sql, (error, result) => {
                if (error) return reject(error)
                resolve(result)
            })
        })
    }

    findById(id) {
        const sql = "SELECT * FROM cursos WHERE id = ?"
        return new Promise((resolve, reject) => {
            conexao.query(sql, [id], (error, result) => {
                if (error) return reject(error)
                resolve(result)
            })
        })
    }

    create({ id, disciplina }) {
        const sql = "INSERT INTO cursos (id, disciplina) VALUES (?, ?)"
        return new Promise((resolve, reject) => {
            conexao.query(sql, [id, disciplina], (error, result) => {
                if (error) return reject(error)
                resolve(result)
            })
        })
    }

    update(id, disciplina) {
        const sql = "UPDATE cursos SET disciplina = ? WHERE id = ?"
        return new Promise((resolve, reject) => {
            conexao.query(sql, [disciplina, id], (error, result) => {
                if (error) return reject(error)
                resolve(result)
            })
        })
    }

    delete(id) {
        const sql = "DELETE FROM cursos WHERE id = ?"
        return new Promise((resolve, reject) => {
            conexao.query(sql, [id], (error, result) => {
                if (error) return reject(error)
                resolve(result)
            })
        })
    }
}

export default new CursoRepository()
