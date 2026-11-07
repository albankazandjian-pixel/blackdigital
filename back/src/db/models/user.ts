import {
  Model,
  InferAttributes,
  InferCreationAttributes,
  DataTypes,
  NonAttribute,
  Association,
  CreationOptional
} from 'sequelize'
import * as bcrypt from 'bcrypt'
import { sequelize } from '.'
import { Token } from './token'
import { Order } from './order'

export class User extends Model<
  InferAttributes<User, { omit: 'tokens' }>,
  InferCreationAttributes<User>
> {
  declare id: CreationOptional<number>
  declare public_user_id: string
  declare first_name: string
  declare last_name: string
  declare company: string
  declare address1: string
  declare zip_code: string
  declare city: string
  declare country: string
  declare email: string
  declare password: string
  declare phone: string

  declare orders?: NonAttribute<Order[]>
  declare tokens?: NonAttribute<Token[]>

  declare static associations: {
    orders: Association<User, Order>
    tokens: Association<User, Token>
  }

  get getPublic(): NonAttribute<Record<string, string>> {
    return {
      userId: this.public_user_id,
      firstName: this.first_name,
      lastName: this.last_name,
      company: this.company,
      address1: this.address1,
      zipCode: this.zip_code,
      city: this.city,
      country: this.country,
      email: this.email,
      phone: this.phone
    }
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    public_user_id: { type: DataTypes.STRING, allowNull: false, unique: true },
    first_name: { type: DataTypes.STRING, allowNull: false },
    last_name: { type: DataTypes.STRING, allowNull: false },
    company: { type: DataTypes.STRING, allowNull: true },
    address1: { type: DataTypes.STRING, allowNull: false },
    zip_code: { type: DataTypes.STRING, allowNull: false },
    city: { type: DataTypes.STRING, allowNull: false },
    country: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [2, 2]
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      set(value: string) {
        const hash = bcrypt.hashSync(value, 10)
        this.setDataValue('password', hash)
      }
    },
    phone: { type: DataTypes.STRING, allowNull: false }
  },
  {
    modelName: 'User',
    tableName: 'users',
    sequelize
  }
)

User.hasMany(Token, {
  foreignKey: 'user_id',
  as: 'tokens'
})

User.hasMany(Order, {
  foreignKey: 'user_id',
  as: 'orders'
})
