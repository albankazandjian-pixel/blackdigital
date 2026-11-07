import express, { Express, NextFunction, Request, Response } from 'express'
import dotenv from 'dotenv'
dotenv.config()
import routes from './routes'
import session from 'express-session'
import passport from './passport'
import SessionFileStore from 'session-file-store'
import { I18n } from 'i18n'
import path from 'path'
import { User } from './db/models/user'

declare module 'express-session' {
  interface SessionData {
    captcha: string
  }
}

declare module 'express-serve-static-core' {
  interface Request {
    user?: User
  }
}

const FileStore = SessionFileStore(session)

const app: Express = express()
const port = process.env.PORT

const i18n = new I18n({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
  fallbacks: {},
  directory: path.join(__dirname, 'locales')
})

app.use(i18n.init)

app.use(
  session({
    store: new FileStore({}),
    name: '_blackdigital',
    secret: 'some very secret string',
    resave: true,
    saveUninitialized: true,
    cookie: {
      maxAge: 60 * 60 * 1000,
      secure: false
    }
  })
)

app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.originalUrl === '/order/webhook') {
    express.raw({ type: 'application/json' })(req, res, next)
  } else {
    express.json()(req, res, next)
  }
})

app.use(passport.initialize())
app.use(passport.session())

app.use('/', routes)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
app.use(function (err: any, _req: Request, res: Response, next: NextFunction) {
  if (err) {
    res.status(400).send(err)
  }
  // else if (typeof err.getCode == 'function') {
  //   res.status(err.getCode()).send({ success: false, message: err.message })
  // }
  else {
    next()
  }
})

app.listen(port, () => {
  console.log(`⚡️[server]: Server is running at http://localhost:${port}`)
})
