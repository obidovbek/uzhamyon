import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  HasMany,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { Order } from './order.model';

@Table({
  tableName: 'users',
  timestamps: true,
})
export class User extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @Column({
    type: DataType.BIGINT,
    unique: true,
    allowNull: false,
  })
  telegram_id!: number;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  username?: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  first_name?: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  last_name?: string;

  @Column({
    type: DataType.STRING(10),
    allowNull: true,
  })
  language_code?: string;

  @HasMany(() => Order)
  orders?: Order[];

  @CreatedAt
  created_at!: Date;

  @UpdatedAt
  updated_at!: Date;
}
