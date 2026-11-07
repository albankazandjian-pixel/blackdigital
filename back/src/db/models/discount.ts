import {
  Model,
  InferAttributes,
  InferCreationAttributes,
  DataTypes,
  CreationOptional
} from 'sequelize'
import { sequelize } from '.'

export class Discount extends Model<
  InferAttributes<Discount>,
  InferCreationAttributes<Discount>
> {
  declare id: CreationOptional<number>
  declare code: string
  declare description: string
  declare is_fixed: string
  declare amount: number
  declare enabled: boolean
}

Discount.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    code: { type: DataTypes.STRING, allowNull: false, unique: true },
    description: { type: DataTypes.STRING, allowNull: false },
    is_fixed: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: true,
      validate: {
        isBoolean: true
      }
    },
    amount: { type: DataTypes.FLOAT, allowNull: false },
    enabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      validate: {
        isBoolean: true
      }
    }
  },
  {
    modelName: 'Discount',
    tableName: 'discounts',
    sequelize
  }
)
