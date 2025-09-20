const express = require('express')
const cors = require('cors');
const Runserver = require('./database/connection');
const todoRouter = require('./routes/todoRoutes');

const app = express()
const PORT = 8000;

app.use(express.json())
app.use(cors())

Runserver()

app.use('/todolist',todoRouter)

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT} port`)
})










