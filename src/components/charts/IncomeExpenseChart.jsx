import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency } from '../../utils/currency.js'
import ChartCard from './ChartCard.jsx'

function IncomeExpenseChart({ data }) {
  const dataAvailable = data.some((month) => month.income || month.expenses)

  return (
    <ChartCard
      dataAvailable={dataAvailable}
      emptyMessage="No hay ingresos ni gastos para el periodo seleccionado."
      title="Ingresos y gastos por mes"
    >
      <div className="w-100" style={{ height: 300, minWidth: 0 }}>
        <ResponsiveContainer height="100%" width="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" />
            <YAxis tickFormatter={(value) => formatCurrency(value)} width={88} />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Legend />
            <Bar dataKey="income" fill="#198754" name="Ingresos" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="#dc3545" name="Gastos" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}

export default IncomeExpenseChart
