import { Sequelize } from 'sequelize-typescript';
import { config } from 'dotenv';
import { User } from '../models/user.model';
import { Service } from '../models/service.model';
import { Order } from '../models/order.model';
import { OrderCredential } from '../models/order-credential.model';
import { Transaction } from '../models/transaction.model';

config();

export const sequelize = new Sequelize(process.env.DATABASE_URL || '', {
  dialect: 'postgres',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  models: [User, Service, Order, OrderCredential, Transaction],
});
