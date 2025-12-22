import router from '@adonisjs/core/services/router'
import middleware from '@adonisjs/core/services/middleware'

router.get('/posts', 'PostsController.index')
router.get('/posts/:id', 'PostsController.show')

router
  .group(() => {
    router.post('/posts', 'PostsController.store')
    router.put('/posts/:id', 'PostsController.update')
    router.delete('/posts/:id', 'PostsController.destroy')
    router.get('/my-posts', 'PostsController.myPosts')
  })
  .use(middleware.auth())
