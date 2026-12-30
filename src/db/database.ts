import Dexie, { type Table } from 'dexie'
import type { Category, FinancialSettings, Transaction } from '../types/finance'

export class FinanceDatabase extends Dexie {
  categories!: Table<Category, number>
  transactions!: Table<Transaction, number>
  settings!: Table<FinancialSettings, string>

  constructor() {
    super('MeuControleFinanceiro')
    this.version(1).stores({
      categories: '++id, name, kind, active',
      transactions: '++id, date, kind, categoryId',
      settings: 'id',
    })
  }
}
export const db = new FinanceDatabase()