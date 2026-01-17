import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
  HasOne,
  HasMany,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { User } from './user.model';
import { Service } from './service.model';
import { OrderCredential } from './order-credential.model';
import { Transaction } from './transaction.model';

@Table({
  tableName: 'orders',
  timestamps: true,
})
export class Order extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  user_id!: string;

  @BelongsTo(() => User)
  user?: User;

  @ForeignKey(() => Service)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  service_id!: string;

  @BelongsTo(() => Service)
  service?: Service;

  @Default('pending')
  @Column({
    type: DataType.STRING(50),
    allowNull: false,
  })
  status!: string;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
  })
  amount_uzs!: number;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  telegram_username?: string;

  @HasOne(() => OrderCredential)
  credential?: OrderCredential;

  @HasMany(() => Transaction)
  transactions?: Transaction[];

  @CreatedAt
  created_at!: Date;

  @UpdatedAt
  updated_at!: Date;
}
