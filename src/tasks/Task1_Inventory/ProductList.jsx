import ProductRow from './ProductRow'
import './ProductList.css'

function ProductList({ products, onDelete, onUpdatePrice, onIncreaseStock, onDecreaseStock }) {
  if (products.length === 0) {
    return (
      <div className="product-list__empty">
        <span className="product-list__empty-icon">📦</span>
        <p>No products found</p>
        <span className="product-list__empty-hint">Add a product to get started</span>
      </div>
    )
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductRow
          key={product.id}
          product={product}
          onDelete={onDelete}
          onUpdatePrice={onUpdatePrice}
          onIncreaseStock={onIncreaseStock}
          onDecreaseStock={onDecreaseStock}
        />
      ))}
    </div>
  )
}

export default ProductList
