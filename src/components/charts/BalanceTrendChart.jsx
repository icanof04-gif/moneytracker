import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCurrency } from '../../utils/currency.js'
import ChartCard from './ChartCard.jsx'

function BalanceTrendChart({ data, hasTransactions }) {
  return (
    <ChartCard
      dataAvailable={hasTransactions}
      emptyMessage="La evolución aparecerá cuando registres movimientos."
      title="Evolución mensual del balance"
    >
      <div className="w-100" style={{ height: 300, minWidth: 0 }}>
        <ResponsiveContainer height="100%" width="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" />
            <YAxis tickFormatter={(value) => formatCurrency(value)} width={88} />
            <Tooltip formatter={(value) => formatCurrency(Number(value))} />
            <Line
              dataKey="balance"
              dot
              name="Balance"
              stroke="#0d6efd"
              strokeWidth={2}
              type="monotone"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartCard>
  )
}

export default BalanceTrendChart
