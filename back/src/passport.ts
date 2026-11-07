import passport from 'passport'
import passportLocal from 'passport-local'
import { User } from './db/models/user'
import * as bcrypt from 'bcrypt'

passport.use(
  new passportLocal.Strategy(
    async (username: string, password: string, done) => {
      try {
        const user = await User.findOne({ where: { email: username } })
        if (!user) {
          return done(
            {
              errors: [{ param: 'username', msg: 'error-not-found' }]
            },
            false
          )
        }
        if (bcrypt.compareSync(password, user.password) == false) {
          return done(
            {
              errors: [{ param: 'password', msg: 'error-invalid' }]
            },
            false
          )
        }
        return done(null, user)
      } catch (err) {
        return done(err)
      }
    }
  )
)

// passport.use(new FacebookStrategy({
//     clientID: process.env.FACEBOOK_APP_ID,
//     clientSecret: process.env.FACEBOOK_APP_SECRET,
//     callbackURL: "https://blackdigital.fr/auth/facebook/callback"
// },
//     function (accessToken, refreshToken, profile, done) {
//         // User.findOrCreate(..., function (err, user) {
//         //     if (err) { return done(err); }
//         //     done(null, user);
//         // });
//     }
// ));

// eslint-disable-next-line @typescript-eslint/no-explicit-any
passport.serializeUser(function (user: any, done) {
  done(null, user.public_user_id)
})

passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await User.findOne({ where: { public_user_id: id } })
    done(null, user)
  } catch (err) {
    return done(err)
  }
})

export default passport
