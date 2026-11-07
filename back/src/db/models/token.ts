import {
  CreationOptional,
  DataTypes,
  ForeignKey,
  InferAttributes,
  InferCreationAttributes,
  Model
} from 'sequelize'
import { sequelize } from '.'
import { User } from './user'

export class Token extends Model<
  InferAttributes<Token>,
  InferCreationAttributes<Token>
> {
  declare token: string
  declare user_id: ForeignKey<User['id']>

  declare createdAt: CreationOptional<Date>
}

// Token.belongsTo(User, {
//   foreignKey: 'user_id',
//   onDelete: 'CASCADE'
// })

Token.init(
  {
    token: { type: DataTypes.STRING },
    createdAt: DataTypes.DATE
  },
  {
    sequelize,
    modelName: 'Token',
    tableName: 'tokens',
    updatedAt: false
  }
)
