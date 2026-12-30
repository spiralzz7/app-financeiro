import { useEffect, useState } from 'react'
import { Activity, ArrowDownLeft, ArrowUpRight, PiggyBank, Wallet } from 'lucide-react'
import { db } from './db/database'
import { initializeDatabase } from './db/seed'

export default function App() {
  const [ready, setReady] = useState(false)
  const [categoryCount, setCategoryCount] = useState(0)
  useEffect(() => {
    initializeDatabase().then(async () => {
      setCategoryCount(await db.categories.count())
      setReady(true)
    }).catch(console.error)
  }, [])

  return (
    <main className="min-h-screen bg-black px-4 py-8 text-slate-100">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex items-center gap-3">
          <div className="rounded-2xl bg-blue-600 p-3"><Wallet size={25} /></div>
          <div><p className="text-sm text-slate-400">Bem-vindo ao</p><h1 className="text-2xl font-bold">Meu Controle Financeiro</h1></div>
        </header>
        <section className="rounded-3xl border border-neutral-800 bg-neutral-950 p-6 shadow-xl">
          <p className="text-sm text-slate-400">Saldo inicial disponível</p>
          <p className="mt-2 text-4xl font-bold tracking-tight">R$ 0,00</p>
          <p className="mt-3 text-sm text-slate-400">Seu controle financeiro começa aqui.</p>
        </section>
        <section className="mt-5 grid gap-3 sm:grid-cols-3">
          {[{ icon: ArrowDownLeft, label: 'Rendimentos', value: 'R$ 0,00', color: 'text-emerald-400' }, { icon: ArrowUpRight, label: 'Despesas', value: 'R$ 0,00', color: 'text-rose-400' }, { icon: PiggyBank, label: 'Guardado', value: 'R$ 0,00', color: 'text-blue-400' }].map(item => (
            <div key={item.label} className="rounded-2xl border border-neutral-800 bg-neutral-950 p-5">
              <item.icon className={item.color} size={21} /><p className="mt-3 text-sm text-slate-400">{item.label}</p><p className="mt-1 text-xl font-semibold">{item.value}</p>
            </div>
          ))}
        </section>
        <section className="mt-5 rounded-2xl border border-neutral-800 bg-neutral-950 p-5">
          <div className="flex items-center gap-2 font-semibold"><Activity size={18} className="text-blue-400" /> Estrutura do aplicativo</div>
          <p className="mt-2 text-sm text-slate-400">{ready ? `Banco de dados local funcionando. ${categoryCount} categorias iniciais cadastradas.` : 'Preparando banco de dados local...'}</p>
          <div className="mt-4 rounded-xl bg-neutral-900 p-3 text-sm text-slate-300">{ready ? 'Etapa 1 iniciada com sucesso: IndexedDB e configurações iniciais prontos.' : 'Aguarde...'}</div>
        </section>
      </div>
    </main>
  )
}