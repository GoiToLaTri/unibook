import { Column, DataType, Model, Table } from 'sequelize-typescript';
import type {
  CreationOptional,
  InferAttributes,
  InferCreationAttributes,
} from 'sequelize';

@Table({ tableName: 'users', timestamps: true })
export class User extends Model<
  InferAttributes<User>,
  InferCreationAttributes<User>
> {
  @Column({
    type: DataType.CHAR(36),
    primaryKey: true,
    allowNull: false,
  })
  declare id: string;

  @Column({ type: DataType.STRING(12), allowNull: false, unique: true })
  declare displayId: string;

  @Column({ type: DataType.STRING(255), allowNull: true, unique: true })
  declare email: string | null;

  @Column({ type: DataType.STRING(30), allowNull: false, unique: true })
  declare username: string;

  @Column({ type: DataType.STRING(255), allowNull: false })
  declare password: string;

  @Column({ type: DataType.STRING(100), allowNull: false })
  declare displayName: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  declare avatarUrl: string | null;

  @Column({
    type: DataType.ENUM('GOOGLE', 'FACEBOOK', 'GITHUB', 'UNIBOOK'),
    allowNull: false,
    defaultValue: 'UNIBOOK',
  })
  declare provider: 'GOOGLE' | 'FACEBOOK' | 'GITHUB' | 'UNIBOOK';

  @Column({
    type: DataType.ENUM('READER', 'ADMIN', 'AUTHOR'),
    allowNull: false,
    defaultValue: 'READER',
  })
  declare role: 'READER' | 'ADMIN' | 'AUTHOR';

  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}
