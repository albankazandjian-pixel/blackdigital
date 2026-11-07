import { Request, Response } from 'express'
import Stripe from 'stripe'
import { makeid } from '../services/cryptoService'
import { Order } from '../db/models/order'
import { calculateOrderAmount } from '../services/orderService'
import {
  handlePaymentIntentFailure,
  handlePaymentIntentSuccess
} from '../services/stripeService'
import { ApiResponse } from '../types'

const stripe = new Stripe(process.env.STRIPE_KEY!)

export const submit = async (
  { body, user }: Request,
  res: Response<
    ApiResponse<{
      client_secret: string
      public_order_id: string
      amount: number
    }>
  >
) => {
  const plan = body.plan as string
  const domain = body.domain as string | undefined
  const discountCode = body.discountCode as string | undefined
  const brand = body.brand as string
  const template = body.template as string
  const websiteType = body.websiteType as string

  const { amount, discountId } = await calculateOrderAmount(
    plan,
    domain,
    discountCode
  )

  if (!amount) {
    return res.status(400).send('Order error')
  }
  const publicOrderId = makeid(8)
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.floor(amount * 100),
    currency: 'eur',
    metadata: {
      order_id: publicOrderId
    }
  })

  if (!paymentIntent.client_secret) {
    return res.status(400).send('Unknown error')
  }

  const order = await Order.create({
    public_order_id: publicOrderId,
    client_secret: paymentIntent.client_secret,
    plan,
    amount,
    brand,
    domain,
    template,
    website_type: websiteType,
    user_id: user?.id,
    ...(discountId && { discount_id: discountId })
  })

  return res.json({
    success: true,
    data: {
      client_secret: paymentIntent.client_secret,
      public_order_id: order.public_order_id,
      amount
    }
  })
}

export const webhook = async ({ body, headers }: Request, res: Response) => {
  const sig = headers['stripe-signature'] as string | Buffer | string[]
  const endpointSecret = 'whsec_Zs1KO41WyJAl7eZC14Rv3h8AVtlwSMLU'

  let event: Stripe.Event | null = null

  try {
    event = stripe.webhooks.constructEvent(body, sig, endpointSecret)
  } catch (err) {
    if (err instanceof Error) {
      return res.status(400).send(`Invalid signature ${err.message}`)
    }
  }

  let intent: Stripe.PaymentIntent | null = null

  try {
    switch (event?.type) {
      case 'payment_intent.succeeded':
        intent = event.data.object
        await handlePaymentIntentSuccess(intent)
        break
      case 'payment_intent.payment_failed':
        intent = event.data.object
        await handlePaymentIntentFailure(intent)
        break
      case 'payment_intent.created':
        intent = event.data.object
        break
      default:
        throw `Unhandled event type ${event?.type}`
    }
  } catch (error) {
    return res.status(400).json({ error })
  }

  res.status(200).end()
}
