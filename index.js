const express = require('express');

const app = express();

const TODO_PATH = '/todo'

app.use(express.json())

var counter = 3

const todos = [{
  'todoid': 1, 'todo': 'Stay alive', 'checked': false
},
{
  'todoid': 2, 'todo': 'eat', 'checked': true
}];

app.get(`${TODO_PATH}/`, (req, res) => {
  res.status(200).send(todos)
});

app.get('/health', ()=>"Hello-World!");

app.post(`${TODO_PATH}/`, (req, res) => {
  const{todo} = req.body
  const{checked} = req.body

  todos.push({"todoid":counter++, "todo":todo, "checked":checked})

  res.status(201).send("Successful")
})

app.delete(`${TODO_PATH}/:todoid`, (req,res) => {

  const{todoid} = req.params

  for (let i = 0; i < todos.length; i++){
    if (todos[i].todoid == todoid){
      todos.splice(i,1)
      res.status(202).send("Successful")
    }
    else{
      res.status(404).send("Todo with given id not present")
    }
  }
})

app.patch(`${TODO_PATH}/:todoid`, (req,res) => {
  const{todoid} = req.body
  const{todo} = req.body
  const{checked} = req.body

  for (let i = 0; i < todos.length; i++){
    if (todos[i].todoid == todoid){
      todos[i] = {"todoid":todoid, "todo":todo, "checked":checked}
      res.status(202).send("Successful")
    }
    else{
      res.status(404).send("Todo with given id not present")
    }
  }
})


app.listen(process.env.PORT || 3000, () => {console.log('http://localhost:3000')})

