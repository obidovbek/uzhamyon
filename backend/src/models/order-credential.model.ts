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
  tableName: 'order_credentials',
  timestamps: true,
})
export class OrderCredential extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => Order)
  @Column({
    type: DataType.UUID,
    unique: true,
    allowNull: false,
  })
  order_id!: string;

  @BelongsTo(() => Order)
  order?: Order;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  username?: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  password?: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  email?: string;

  @Column({
    type: DataType.JSONB,
    allowNull: true,
  })
  additional_data?: Record<string, any>;

  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  fulfilled_by?: string;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  fulfilled_at?: Date;

  @CreatedAt
  created_at!: Date;

  @UpdatedAt
  updated_at!: Date;
}
