const express = require('express')

const app = express()
const PORT =4000

app.use(express.json())

app.get('/',(req, res)=>{
    res.send('On it To Do')

})

//Creating the tasks on the todo list
let todos=[
    {id:1, task:'Wash Utensils', completed: false},
    {id:2, task:'Wash Clothes', completed: false},
    {id:3, task:'Learn Node.js', completed: true},
    {id:4, task:'Networking', completed: true},
    {id:5, task:'Rest', completed: false},
    {id:6, task:'Drink Water', completed: false}
]

//Endpoints
//Get
app.get('/todos',(req,res)=>{
    res.json({status: 'success', data:todos })
})



//Post
app.post('/todos',(req,res)=>{
    const{task} =req.body;
    if(!task) return res.status(400).json (
        { status: 'error', 
        message: 'Task is required' })
    
        const newTodo ={id:todos.length+1, 
            task, 
            completed:false}
         todos.push(newTodo)
        res.json({status:'success', data:newTodo});
})

//PUT
app.put('/todos/:id', (req,res)=>{
    const id =parseInt(req.params.id);
    const{ task, completed}=req.body;
    const todo =todos.find(t=>t.id ===id)
     if (!todo) {return res.status(404).json({ status: 'error', message: 'Task not found' });}

     if (task !== undefined) todo.task = task;
     if (completed !== undefined) todo.completed = completed;
     res.json({ status: 'success', data: todo });
})


//Delete
app.delete('/todos/:id',(req,res)=>{
    const id =parseInt(req.params.id);
    const index =todos.findIndex(t=>t.id===id);
    if(index===-1){return res.status(404).json({ status: 'error', message: 'Task not found' });}

    const deleted =todos.splice(index, 1);
    res.json({status:'success', data:deleted[0]})
})

app.listen(PORT, ()=> console.log('Server running on http://localhost:4000'))

