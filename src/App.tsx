import { AllowanceCard } from './AllowanceCard'
import './App.css'

function App() {
  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      {/* With buckets: total = accrued + sum of bucket totals */}
      <AllowanceCard
        name="Monthly Budget"
        allowance={500}
        accrued={125}
        buckets={[
          { id: '1', name: 'Groceries', total: 300 },
          { id: '2', name: 'Entertainment', total: 80 },
          { id: '3', name: 'Transport', total: 45 },
        ]}
      />

      {/* Without buckets: total = accrued + allowance */}
      <AllowanceCard
        name="Savings"
        allowance={200}
        accrued={50}
      />
    </div>
  )
}

export default App
