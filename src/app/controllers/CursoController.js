import CursoRepository from '../repositories/CursoRepository.js'

class CursoController {
    async index(req, res) {
        try {
            const cursos = await CursoRepository.findAll()
            res.status(200).json(cursos)
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }

    async show(req, res) {
        try {
            const { id } = req.params
            const curso = await CursoRepository.findById(id)

            if (curso.length > 0) {
                res.status(200).json(curso[0])
            } else {
                res.status(404).json({ mensagem: "Curso não encontrado" })
            }
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }

    async store(req, res) {
        try {
            const { id, disciplina } = req.body
            await CursoRepository.create({ id, disciplina })
            res.status(201).json({ id, disciplina })
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ mensagem: "Já existe um curso com esse ID" })
            }
            res.status(500).json({ error: error.message })
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params
            const { disciplina } = req.body
            const result = await CursoRepository.update(id, disciplina)

            if (result.affectedRows > 0) {
                res.status(200).json({ mensagem: "Curso atualizado com sucesso", id, disciplina })
            } else {
                res.status(404).json({ mensagem: "Curso não encontrado" })
            }
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params
            const result = await CursoRepository.delete(id)

            if (result.affectedRows > 0) {
                res.status(200).json({ mensagem: `Curso com id ${id} deletado com sucesso` })
            } else {
                res.status(404).json({ mensagem: "Curso não encontrado" })
            }
        } catch (error) {
            res.status(500).json({ error: error.message })
        }
    }
}

export default new CursoController()
