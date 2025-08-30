import express from 'express';

export const router = express.Router();

let todosDB = [
    {
        name: 'Learn elixir',
        done: false,
    },
];

router.get('/todos', (req, res) => {
    res.status(200).json({ success: true, data: todosDB });
});

router.post('/todo', (req, res) => {
    const newTodo = req.body;
    todosDB.push(newTodo);
    res.status(200).json({ success: true, message: 'Todo added successfully' });
});

// homework
router.put('/', (req, res) => {});

router.delete('/todo', (req, res) => {
    const todoName = req.body.todoName;
    const todo = todosDB.find((t) => t.name === todoName);
    if (!todo)
        return res
            .status(404)
            .json({
                success: false,
                message: 'Invalid todo name. Todo not found. Nodemon test',
            });
    todosDB = todosDB.filter((t) => t.name !== todoName);
    res.status(200).json({ success: true, message: 'Todo deleeted' });
});
