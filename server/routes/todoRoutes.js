const express = require('express')
const { getalltodo, createtodo, updatetodo, deletetodo } = require('../controllers/todoctrl')




const todoRouter = express.Router()

// get-> read
//post-> send/create
//put-> update
//delete-> delete

todoRouter.get('/getall', getalltodo)
todoRouter.post('/', createtodo)
todoRouter.put('/updatetodo/:id', updatetodo)
todoRouter.delete('/deletetodo/:id', deletetodo)


module.exports = todoRouter
