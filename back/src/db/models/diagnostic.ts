import {
  Model,
  InferAttributes,
  InferCreationAttributes,
  DataTypes,
  CreationOptional
} from 'sequelize'
import { sequelize } from '.'

export class Diagnostic extends Model<
  InferAttributes<Diagnostic>,
  InferCreationAttributes<Diagnostic>
> {
  declare id: CreationOptional<number>
  declare protocol: 'http:' | 'https:'
  declare hostname: string
  declare score_color: number
  declare score_weight: number
  declare score_geo: string
}

Diagnostic.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    protocol: {
      type: DataTypes.ENUM('http:', 'https:'),
      allowNull: false
    },
    hostname: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    score_color: DataTypes.FLOAT,
    score_weight: DataTypes.FLOAT,
    score_geo: DataTypes.STRING
  },
  {
    modelName: 'Diagnostic',
    tableName: 'diagnostics',
    sequelize
  }
)
