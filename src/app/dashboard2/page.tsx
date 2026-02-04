import React from 'react'
import ChartClient from './ChartClient'

export default function Dashboard2Page() {
  return (
    <>
      <section className="md:col-span-2 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-card rounded-lg shadow"> 
            <h2 className="text-lg font-semibold">Usuários ativos</h2>
            <p className="text-3xl font-bold mt-2">1.234</p>
          </div>

          <div className="p-4 bg-card rounded-lg shadow">
            <h2 className="text-lg font-semibold">Receita (mês)</h2>
            <p className="text-3xl font-bold mt-2">R$ 45.600</p>
          </div>
        </div>

        <div className="p-4 bg-card rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Gráfico principal</h2>
          <div className="h-64 bg-muted rounded">
            <ChartClient />
          </div>
        </div>
      </section>

      <aside className="p-4 bg-card rounded-lg shadow">
        <h3 className="font-semibold">Atalhos</h3>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>- Relatórios</li>
          <li>- Usuários</li>
          <li>- Configurações</li>
        </ul>
      </aside>
    </>
  )
}
