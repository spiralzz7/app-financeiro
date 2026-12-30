import { db } from './database'
import type { Category } from '../types/finance'

const initialCategories: Category[] = [
  { name: 'Faculdade', kind: 'fixed', color: '#64748b', icon: 'graduation-cap', active: true },
  { name: 'Internet', kind: 'fixed', color: '#64748b', icon: 'wifi', active: true },
  { name: 'Água', kind: 'fixed', color: '#0ea5e9', icon: 'droplets', active: true },
  { name: 'Assinaturas', kind: 'fixed', color: '#8b5cf6', icon: 'repeat', active: true },
  { name: 'Plano de celular', kind: 'fixed', color: '#64748b', icon: 'smartphone', active: true },
  { name: 'Comida/Bebidas/Suplementos', kind: 'variable', color: '#f97316', icon: 'utensils', active: true },
  { name: 'Combustível', kind: 'variable', color: '#eab308', icon: 'fuel', active: true },
  { name: 'Compras do mês', kind: 'variable', color: '#ec4899', icon: 'shopping-bag', active: true },
  { name: 'Vestuário e Acessórios', kind: 'variable', color: '#a855f7', icon: 'shirt', active: true },
  { name: 'Corte de Cabelo', kind: 'variable', color: '#14b8a6', icon: 'scissors', active: true },
  { name: 'Eletrônicos', kind: 'variable', color: '#6366f1', icon: 'laptop', active: true },
  { name: 'Cofrinho/Investimentos', kind: 'saving', color: '#2563eb', icon: 'piggy-bank', active: true },
  { name: 'Salário', kind: 'income', color: '#16a34a', icon: 'wallet', active: true },
  { name: 'Renda extra', kind: 'income', color: '#16a34a', icon: 'plus-circle', active: true },
]
export async function initializeDatabase() {
  if (await db.categories.count() === 0) await db.categories.bulkAdd(initialCategories)
  if (!(await db.settings.get('main'))) {
    await db.settings.put({ id: 'main', initialBalanceCents: 0, currency: 'BRL', monthStartsOn: 1 })
  }
}