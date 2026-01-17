import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { Order } from './order.model';

@Table({
  tableName: 'transactions',
  timestamps: true,
})
export class Transaction extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => Order)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  order_id!: string;

  @BelongsTo(() => Order)
  order?: Order;

  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  payment_method!: string;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
  })
  amount_uzs!: number;

  @Default('pending')
  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  status!: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  payment_id?: string;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  metadata?: Record<string, any>;

  @CreatedAt
  created_at!: Date;

  @UpdatedAt
  updated_at!: Date;
}
