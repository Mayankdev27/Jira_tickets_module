import db from '../config/db.js'
export const createTask = async(req,res)=>{
    const {title,description} = req.body;
     await db.query(
'INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)',
[title, description, req.user.id]
)
res.status(201).json({message:'Task Created'})
}

export const getTasks = async(req,res)=>{
    const [tasks] = await db.query(
        'SELECT*FROM tasks WHERE user_id =?',
        [req.user.id]
    )
    res.json(tasks)
}

export const updateTask = async (req, res) => {
const { title, description } = req.body


await db.query(
'UPDATE tasks SET title=?, description=? WHERE id=? AND user_id=?',
[title, description, req.params.id, req.user.id]
)


res.json({ message: 'Task updated' })
}


export const deleteTask = async (req, res) => {
await db.query(
'DELETE FROM tasks WHERE id=? AND user_id=?',
[req.params.id, req.user.id]
)


res.json({ message: 'Task deleted' })
}


export const getAllTasksAdmin = async (req, res) => {
const [tasks] = await db.query('SELECT * FROM tasks')
res.json(tasks)
}

