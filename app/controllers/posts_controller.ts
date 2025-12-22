// app/controllers/posts_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import Post from '#models/post'

export default class PostsController {
  // Public: all published posts
  async index() {
    return Post.query().where('status', 'published').orderBy('id', 'desc')
  }

  // Public: single published post
  async show({ params }: HttpContext) {
    return Post.query().where('id', params.id).where('status', 'published').firstOrFail()
  }

  // Auth: create post
  async store({ request, auth, response }: HttpContext) {
    const data = request.only(['title', 'content', 'status'])
    const post = await auth.user!.related('posts').create(data)
    return response.status(201).json(post)
  }

  // Auth: update own post
  async update({ params, request, auth, response }: HttpContext) {
    const post = await Post.findOrFail(params.id)

    if (post.userId !== auth.user!.id) {
      return response.unauthorized({ message: 'Not allowed' })
    }

    post.merge(request.only(['title', 'content', 'status']))
    await post.save()
    return post
  }

  // Auth: delete own post
  async destroy({ params, auth, response }: HttpContext) {
    const post = await Post.findOrFail(params.id)

    if (post.userId !== auth.user!.id) {
      return response.unauthorized({ message: 'Not allowed' })
    }

    await post.delete()
    return response.noContent()
  }

  // Auth: logged-in user's posts
  async myPosts({ auth }: HttpContext) {
    return Post.query().where('user_id', auth.user!.id).orderBy('id', 'desc')
  }
}
