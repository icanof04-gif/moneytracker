import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { formatCurrency } from '../../utils/currency.js'
import ChartCard from './ChartCard.jsx'

function ExpenseCategoryChart({ data }) {
  return (
    <ChartCard
      dataAvailable={data.length > 0}
      emptyMessage="No hay gastos para mostrar por categoría."
      title="Gastos por categoría"
    >
      <div className="w-100" style={{ height: 300, minWidth: 0 }}>
        <ResponsiveContainer height="100%" width="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="amountInCents"
              innerRadius={55}
              nameKey="name"
              outerRadius={95}
              paddingAngle={2}
            >
              {data.map((entry) => (
                <Cell fill={entry.color} key={entry.categoryId} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}

export default ExpenseCategoryChart
