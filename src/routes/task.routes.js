import express from 'express'
import { auth } from '../middlewares/auth.middleware.js'
import { isAdmin } from '../middlewares/role.middleware.js'
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  getAllTasksAdmin
} from '../controllers/task.controller.js'

const router = express.Router()

router.post('/', auth, createTask)
router.get('/', auth, getTasks)
router.put('/:id', auth, updateTask)
router.delete('/:id', auth, deleteTask)

router.get('/admin/all', auth, isAdmin, getAllTasksAdmin)

export default router
