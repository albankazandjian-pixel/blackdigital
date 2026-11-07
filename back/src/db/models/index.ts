import { Sequelize, Dialect } from 'sequelize'
const env =
  (process.env.NODE_ENV as 'development' | 'production' | 'test') ??
  'development'
import dbConfig from '../config.json'

const config = dbConfig[env]

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  { dialect: config.dialect as Dialect, port: config.port, host: config.host }
)

export { sequelize }
