import express from 'express'
import contactRoute from './contact'
import authRoute from './auth'
import userRoute from './user'
import diagnoseRoute from './diagnose'
import builderRoute from './builder'
import templateRoute from './template'
import productRoute from './product'
import orderRoute from './order'

const routes = express.Router()

routes.use('/contact', contactRoute)
routes.use('/auth', authRoute)
routes.use('/user', userRoute)
routes.use('/diagnose', diagnoseRoute)
routes.use('/builder', builderRoute)
routes.use('/template', templateRoute)
routes.use('/product', productRoute)
routes.use('/order', orderRoute)

export default routes
