import {
  Model,
  InferAttributes,
  InferCreationAttributes,
  DataTypes,
  NonAttribute,
  CreationOptional,
  ForeignKey
} from 'sequelize'
import { sequelize } from '.'
import { User } from './user'
import { Discount } from './discount'

export class Order extends Model<
  InferAttributes<Order>,
  InferCreationAttributes<Order>
> {
  declare id: CreationOptional<number>
  declare public_order_id: string
  declare status: CreationOptional<string>
  declare client_secret: string
  declare domain: string | null
  declare plan: string
  declare amount: number
  declare template: string | null
  declare brand: string | null
  declare website_type: string | null

  declare user_id: ForeignKey<User['id']>
  declare discount_id: CreationOptional<ForeignKey<Discount['id']>>

  declare user: NonAttribute<User>

  get getPublic(): NonAttribute<Record<string, string | number | null>> {
    return {
      orderId: this.public_order_id,
      status: this.status,
      domain: this.domain,
      plan: this.plan,
      amount: this.amount,
      template: this.template,
      brand: this.brand,
      websiteType: this.website_type
    }
  }
}

Order.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    public_order_id: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isAlphanumeric: true
      }
    },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'NEW' },
    client_secret: { type: DataTypes.STRING, allowNull: false },
    domain: {
      type: DataTypes.STRING,
      validate: {
        isUrl: true
      }
    },
    plan: { type: DataTypes.STRING, allowNull: false },
    amount: { type: DataTypes.STRING, allowNull: false },
    template: { type: DataTypes.STRING },
    brand: { type: DataTypes.STRING },
    website_type: { type: DataTypes.STRING }
  },
  {
    modelName: 'Order',
    tableName: 'orders',
    sequelize
  }
)

Order.belongsTo(Discount, { foreignKey: 'discount_id' })
