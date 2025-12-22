import router from '@adonisjs/core/services/router'
import NotesController from '#controllers/notes_controller'
import { middleware } from './kernel.js'

// PUBLIC
router.get('/notes', [NotesController, 'index'])

// PROTECTED (middleware practice)
router.group(() => {
  router.post('/notes', [NotesController, 'store'])
  router.put('/notes/:id', [NotesController, 'update'])
  router.delete('/notes/:id', [NotesController, 'destroy'])
}).use([middleware.fakeAuth()])

