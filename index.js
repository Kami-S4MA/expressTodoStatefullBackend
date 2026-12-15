const express = require('express');
const cors = require('cors');
const path = require('path')

const app = express();
app.use(cors())

const TODO_PATH = '/todo'

app.use(express.json())

app.use(express.static(path.join(__dirname, 'public')))

var counter = 3

var todos = [{
  'todoid': 1, 'todo': 'Stay alive', 'checked': false
},
{
  'todoid': 2, 'todo': 'eat', 'checked': true
}];

app.get('/health', (req,res) => {
  res.status(200).send("Hello World!")
});


app.get(`${TODO_PATH}/`, (req, res) => {
  res.status(200).send(todos)
});


app.post(`${TODO_PATH}/`, (req, res) => {
  const{todo} = req.body
  const newTodo = {"todoid":counter++, "todo":todo, "checked":false}
  todos.push(newTodo)

  res.status(201).send(newTodo)
})

app.delete(`${TODO_PATH}/:todoid`, (req,res) => {

  const{todoid} = req.params

  const oldLength = todos.length

  todos = todos.filter(item => item.todoid != todoid)

  if (oldLength === todos.length) 
    res.status(404).send("Todo with given id not present")
  
  else res.status(204).end()
  
})

app.patch(`${TODO_PATH}/:todoid`, (req,res) => {
  const{todoid} = req.params
  const{todo, checked} = req.body

  for (let i = 0; i < todos.length; i++){
    if (todos[i].todoid == parseInt(todoid)){
      todos[i].todo = todo ?? todos[i].todo
      todos[i].checked = checked ?? todos[i].checked
      res.status(200).send(todos[i])
    }
  }
  res.status(404).end()
})


app.listen(process.env.PORT || 3000, () => {console.log('http://localhost:3000')})

