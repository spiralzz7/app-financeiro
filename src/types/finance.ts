export type EntryKind = 'income' | 'expense' | 'saving' | 'withdrawal'
export type CategoryKind = 'fixed' | 'variable' | 'saving' | 'income'
export interface Category {
  id?: number
  name: string
  kind: CategoryKind
  color: string
  icon: string
  active: boolean
}
export interface Transaction {
  id?: number
  description: string
  amountCents: number
  kind: EntryKind
  categoryId: number
  date: string
  note?: string
}
export interface FinancialSettings {
  id: 'main'
  initialBalanceCents: number
  currency: 'BRL'
  monthStartsOn: 1
}