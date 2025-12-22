import router from '@adonisjs/core/services/router'



// Basic declaration of routes
// router.get('/', () => {
//   return 'Hello world from the home page.'
// })

router.get('/about', () => {
  return 'This is the about page.'
})

// router.get('/posts/:id', ({ params }) => {
//   return `This is post with id ${params.id}`
// })

// Routes Params 
// router.get('/users/:id',({params})=>{
//   return `user is ${params.id}`
// })

// Multiple Params

// router.get('/users/:id/comments/:commentId',({params})=>{
//   return `id is ${params.id} and comment id is ${params.commentId}`
// })

// Optional Params
// router.get('/posts/:id?',({params})=>{
//   if(!params.id){
//     return `showing all posts`
//   }
//   return `showing post wiht id is: ${params.id}`
// })

// wildcard params

// router.get('/docs/:category/*', ({ params }) => {
//   console.log(params.category)   // named param
//   console.log(params['*'])       // wildcard array
// })

// Params Matcher
// router.get('/posts/:id', ({ params }) => {
//   console.log(params.id)  // ab number hoga
// })
// .where('id', {
//   match: /^[0-9]+$/,     // sirf digits allow (validation)
//   cast: (value) => Number(value)  // string '123' 
// }
// )

// inbuilt Matcher

// Optional: Global matchers (sab jagah apply ho jaayenge)
// router.where('id', router.matchers.number())
// router.where('slug', router.matchers.slug())

// 1. number() matcher – :id sirf numeric allow karega + number mein convert
// router.get('/posts/:id', ({ params }) => {
//   console.log(params.id)         // number type (jaise 123)
//   console.log(typeof params.id)  // "number"
//   return `Post ID: ${params.id} (Type: ${typeof params.id})`
// }).where('id', router.matchers.number())

// // 2. uuid() matcher – user ID UUID format mein hona chahiye
// router.get('/users/:userId', ({ params }) => {
//   console.log(params.userId)     // string UUID
//   return `User UUID: ${params.userId}`
// }).where('userId', router.matchers.uuid())

// // 3. slug() matcher – blog post ka clean URL
// router.get('/blog/:slug', ({ params }) => {
//   console.log(params.slug)       // validated slug
//   return `Blog post: ${params.slug}`
// }).where('slug', router.matchers.slug())

// // Bonus: Multiple params mein alag-alag matchers
// router.get('/posts/:postId/comments/:commentId', ({ params }) => {
//   return `Post: ${params.postId}, Comment: ${params.commentId}`
// })
// .where('postId', router.matchers.number())
// .where('commentId', router.matchers.number())


// // Yeh Global Matchers hain – poori app pe apply
// router.where('id', router.matchers.number())      // har :id ab number hoga
// router.where('slug', router.matchers.slug())       // har :slug valid slug hoga
// router.where('uuid', router.matchers.uuid())      // har :uuid valid UUID

// // Ab neeche saare routes likho – inhe .where() likhne ki zaroorat nahi!
// router.get('/posts/:id', ({ params }) => {
//   console.log(params.id)         // → number (jaise 123)
//   console.log(typeof params.id)  // → "number"
//   return `Post ID: ${params.id}`
// })

// router.get('/users/:uuid', ({ params }) => {
//   return `User UUID: ${params.uuid}`  // auto validated + string UUID
// })

// router.get('/blog/:slug', ({ params }) => {
//   return `Blog: ${params.slug}`       // auto slug validated
// })

// router.get('/categories/:id/sub/:id', ({ params }) => {
//   // Dono :id number ban gaye global ki wajah se!
//   return `Category: ${params.id}, Sub: ${params.id}`
// })


// Router.any()

// import { validator } from '@adonisjs/validator'

// router.any('/contact', async ({ request, view, response }) => {
//   if (request.method() === 'GET') {
//     // Form page dikhao (Inertia ya Edge template)
//     return view.render('contact')  // Ya Inertia.render('Contact')
//   }

//   if (request.method() === 'POST') {
//     // Validation
//     const data = await request.validateUsing(
//       validator.schema.create({
//         name: validator.schema.string(),
//         email: validator.schema.string({ format: 'email' }),
//         message: validator.schema.string(),
//       })
//     )

//     // Yahan email bhejo ya DB mein save karo
//     console.log('Contact form submitted:', data)

//     // Success message ke saath redirect ya JSON return
//     return response.redirect().back().with('success', 'Message sent successfully!')
//   }
// })

