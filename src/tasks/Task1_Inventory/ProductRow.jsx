import { useState } from 'react'
import './ProductRow.css'

function ProductRow({ product, onDelete, onUpdatePrice, onIncreaseStock, onDecreaseStock }) {
  const [isEditingPrice, setIsEditingPrice] = useState(false)
  const [newPrice, setNewPrice] = useState(product.price)

  const handlePriceSave = () => {
    const parsed = parseFloat(newPrice)
    if (!isNaN(parsed) && parsed >= 0) {
      onUpdatePrice(product.id, parsed)
    }
    setIsEditingPrice(false)
  }

  const handlePriceKeyDown = (e) => {
    if (e.key === 'Enter') handlePriceSave()
    if (e.key === 'Escape') {
      setNewPrice(product.price)
      setIsEditingPrice(false)
    }
  }

  const totalValue = (product.price * product.stock).toFixed(2)

  return (
    <div className="product-row">
      <div className="product-row__info">
        <span className="product-row__name">{product.name}</span>
        <span className="product-row__value">Value: ${totalValue}</span>
      </div>

      <div className="product-row__price">
        {isEditingPrice ? (
          <input
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            onBlur={handlePriceSave}
            onKeyDown={handlePriceKeyDown}
            className="product-row__price-input"
            min="0"
            step="0.01"
            autoFocus
          />
        ) : (
          <button
            className="product-row__price-display"
            onClick={() => {
              setNewPrice(product.price)
              setIsEditingPrice(true)
            }}
            title="Click to edit price"
          >
            ${product.price.toFixed(2)}
          </button>
        )}
      </div>

      <div className="product-row__stock">
        <button
          className="product-row__stock-btn product-row__stock-btn--minus"
          onClick={() => onDecreaseStock(product.id)}
          disabled={product.stock <= 0}
        >
          -
        </button>
        <span className="product-row__stock-count">{product.stock}</span>
        <button
          className="product-row__stock-btn product-row__stock-btn--plus"
          onClick={() => onIncreaseStock(product.id)}
        >
          +
        </button>
      </div>

      <button
        className="product-row__delete"
        onClick={() => onDelete(product.id)}
        title="Delete product"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  )
}

export default ProductRow
