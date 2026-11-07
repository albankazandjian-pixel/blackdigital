import { Order } from '../db/models/order'
import { User } from '../db/models/user'
import Stripe from 'stripe'
import notificationService from '../services/notificationService'

export const handlePaymentIntentSuccess = async (
  intent: Stripe.PaymentIntent
) => {
  const order = await Order.findOne({
    where: { client_secret: intent.client_secret ?? '' },
    include: User
  })

  if (order == null) {
    throw 'unknown client secret ' + intent.client_secret
  }
  order.status = 'PAID'
  await order.save()
  await notificationService.sendInternal(
    'Order [' + order.public_order_id + '] [' + order.status + ']',
    { intent: JSON.stringify(intent) }
  )

  await notificationService.sendOrderPaid(order)
}

export const handlePaymentIntentFailure = async (
  intent: Stripe.PaymentIntent
) => {
  const message = intent.last_payment_error && intent.last_payment_error.message
  console.log('Failed:', intent.id, message)
  const order = await Order.findOne({
    where: { client_secret: intent.client_secret ?? '' }
  })
  if (order == null) {
    throw 'unknown client secret ' + intent.client_secret
  }
  order.status = 'FAILED'
  await order.save()
  await notificationService.sendInternal(
    'Order [' + order.public_order_id + '] [' + order.status + ']',
    { intent: JSON.stringify(intent) }
  )
}
