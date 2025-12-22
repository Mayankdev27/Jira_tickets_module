import type { HttpContext } from '@adonisjs/core/http'

export default class FakeAuthMiddleware {
  async handle({ request, response }: HttpContext, next: () => Promise<void>) {
    const userId = request.header('x-user-id')

    if (!userId) {
      return response.unauthorized({
        message: 'Please login (x-user-id missing)',
      })
    }


    request.ctx!.user = { id: userId }

    await next()
  }
}
