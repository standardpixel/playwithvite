import './AllowanceCard.css'

export interface Bucket {
  id: string
  name: string
  total: number
}

export interface AllowanceCardProps {
  /** Name/label for this allowance */
  name: string
  /** The base allowance amount per period */
  allowance: number
  /** Amount accrued in the current period */
  accrued: number
  /** Optional buckets; if present, their totals are added to accrued */
  buckets?: Bucket[]
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function AllowanceCard({ name, allowance, accrued, buckets = [] }: AllowanceCardProps) {
  const bucketsTotal = buckets.reduce((sum, b) => sum + b.total, 0)
  const hasBuckets = buckets.length > 0

  // Total = accrued this period + existing bucket totals (or + allowance if no buckets)
  const total = hasBuckets ? accrued + bucketsTotal : accrued + allowance

  return (
    <div className="allowance-card">
      <h2 className="allowance-card__name">{name}</h2>

      <div className="allowance-card__total">
        {formatCurrency(total)}
      </div>
      <div className="allowance-card__period">
        ({formatCurrency(accrued)} this period)
      </div>

      {hasBuckets && (
        <div className="allowance-card__buckets">
          {buckets.map((bucket) => (
            <div key={bucket.id} className="allowance-card__bucket">
              <span className="allowance-card__bucket-name">{bucket.name}</span>
              <span className="allowance-card__bucket-total">{formatCurrency(bucket.total)}</span>
            </div>
          ))}
          <div className="allowance-card__bucket allowance-card__bucket--sum">
            <span className="allowance-card__bucket-name">Buckets total</span>
            <span className="allowance-card__bucket-total">{formatCurrency(bucketsTotal)}</span>
          </div>
        </div>
      )}

      {!hasBuckets && (
        <div className="allowance-card__allowance-row">
          <span>Allowance per period</span>
          <span>{formatCurrency(allowance)}</span>
        </div>
      )}
    </div>
  )
}
