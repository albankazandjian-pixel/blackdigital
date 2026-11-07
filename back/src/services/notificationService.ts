// const i18n = require('../i18n');
import nodemailer from 'nodemailer'
import Email from 'email-templates'
import { User } from '../db/models/user'
import path from 'path'
import { Order } from '../db/models/order'

const formatAmount = (amount: number) => {
  const formatter = new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  })
  return formatter.format(amount / 100)
}

class NotificationService {
  email: Email

  transport: {
    host?: string
    port: number
    auth: { user?: string; pass?: string }
  }

  constructor() {
    this.transport = {
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT ?? ''),
      auth: {
        user: process.env.SMTP_USERNAME,
        pass: process.env.SMTP_PASSWORD
      }
    }
    this.email = new Email({
      views: {
        root: path.join(__dirname, '/../emails')
      },
      message: {
        from: process.env.SMTP_FROM
      },
      send: true,
      // preview: {
      //   open: {
      //     app: 'firefox',
      //     wait: false
      //   }
      // },
      transport: this.transport,
      i18n: {
        locales: ['fr', 'en'],
        defaultLocale: 'fr',
        fallbacks: {},
        directory: path.join(__dirname, '/../locales')
      }
    })
  }

  async sendInternal(
    title: string,
    obj: Record<string, string | number>
  ): Promise<string> {
    const transport = nodemailer.createTransport(this.transport)

    const info = await transport.sendMail({
      from: process.env.SMTP_FROM, // Sender address
      to: process.env.SMTP_TO, // List of recipients
      subject: title + ' - Black Digital', // Subject line
      text: JSON.stringify(obj, null, 2) // Plain text body
    })
    return info.messageId
  }

  async sendOrderPaid(order: Order) {
    try {
      await this.email.send({
        template: 'order_paid',
        message: {
          to: order.user.email
        },
        locals: {
          locale: 'fr',
          name: order.user.first_name + ' ' + order.user.last_name,
          plan: order.plan,
          template: order.template,
          domain: order.domain,
          public_order_id: order.public_order_id,
          amount: formatAmount(order.amount)
        }
      })
    } catch (error) {
      return { success: false, error: error }
    }
    return { success: true }
  }

  //   async sendOrderValidated(order, password) {
  //     try {
  //       await this.email.send({
  //         template: 'order_validated',
  //         message: {
  //           to: order.User.email
  //         },
  //         locals: {
  //           locale: 'fr',
  //           name: order.User.first_name + ' ' + order.User.last_name,
  //           domain: this.formatUrl(order.domain),
  //           admin_url: this.formatUrl(order.domain + '/wp-admin/'),
  //           login: order.User.email,
  //           password: password,
  //           __: i18n.__
  //         }
  //       })
  //     } catch (error) {
  //       return { success: false, error: error }
  //     }
  //     return { success: true }
  //   }

  async sendUserCreated(user: User) {
    try {
      await this.email.send({
        template: 'user_created',
        message: {
          to: user.email
        },
        locals: {
          locale: 'fr',
          name: user.first_name + ' ' + user.last_name,
          login: user.email
        }
      })
    } catch (error) {
      return { success: false, error: error }
    }
    return { success: true }
  }

  async sendPasswordReset(
    user: User
  ): Promise<{ success: true } | { success: false; error: string }> {
    try {
      if (!user.tokens || !user.tokens.length) {
        throw Error('Token not found')
      }
      await this.email.send({
        template: 'password_reset',
        message: {
          to: user.email
        },
        locals: {
          locale: 'fr',
          name: user.first_name + ' ' + user.last_name,
          url: this.formatUrl(
            process.env.FRONT_URL +
              '/fr/changePassword/' +
              user.public_user_id +
              '/' +
              user.tokens[0].token
          )
        }
      })
    } catch (error) {
      if (error instanceof Error) {
        return { success: false, error: error.message }
      }
      return { success: false, error: 'Unknown error' }
    }
    return { success: true }
  }

  //   formatAmount(amount) {
  //     var formatter = new Intl.NumberFormat('fr-FR', {
  //       style: 'currency',
  //       currency: 'EUR'
  //     })
  //     return formatter.format(amount / 100)
  //   }

  formatUrl(domain: string) {
    if (domain.startsWith('http://') || domain.startsWith('https://')) {
      return domain
    }
    return 'https://' + domain
  }
}

const ns = new NotificationService()

export default ns
