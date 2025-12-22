import type { HttpContext } from '@adonisjs/core/http'

let notes: any[] = []

export default class NotesController {
  // READ (public)
  async index() {
    return notes
  }

  // CREATE
  async store({ request }: HttpContext) {
    const data = request.only(['title', 'content'])

    const note = {
      id: Date.now(),
      ...data,
    }

    notes.push(note)
    return note
  }

  // UPDATE
  async update({ params, request, response }: HttpContext) {
    const note = notes.find(n => n.id == params.id)
    if (!note) return response.notFound()

    note.title = request.input('title')
    note.content = request.input('content')

    return note
  }

  // DELETE
  async destroy({ params, response }: HttpContext) {
    notes = notes.filter(n => n.id != params.id)
    return response.ok({ message: 'Note deleted' })
  }
}
