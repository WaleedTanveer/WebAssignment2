import { useState } from 'react'
import { generateId } from '../../utils/idGenerator'
import ProductForm from './ProductForm'
import ProductList from './ProductList'
import './InventoryApp.css'

function InventoryApp() {
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  const handleAddProduct = ({ name, price, stock }) => {
    setProducts(prev => [...prev, { id: generateId(), name, price, stock }])
  }

  const handleDelete = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  const handleUpdatePrice = (id, newPrice) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, price: newPrice } : p))
    )
  }

  const handleIncreaseStock = (id) => {
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, stock: p.stock + 1 } : p))
    )
  }

  const handleDecreaseStock = (id) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, stock: Math.max(0, p.stock - 1) } : p
      )
    )
  }

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0)

  return (
    <div className="inventory">
      <div className="inventory__header">
        <div>
          <h2 className="inventory__title">Inventory Management</h2>
          <p className="inventory__subtitle">Manage your store products and stock levels</p>
        </div>
        <div className="inventory__total">
          <span className="inventory__total-label">Total Value</span>
          <span className="inventory__total-value">${totalValue.toFixed(2)}</span>
        </div>
      </div>

      <ProductForm onAddProduct={handleAddProduct} />

      <div className="inventory__search">
        <svg className="inventory__search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="inventory__search-input"
        />
        {searchTerm && (
          <span className="inventory__search-count">
            {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      <ProductList
        products={filteredProducts}
        onDelete={handleDelete}
        onUpdatePrice={handleUpdatePrice}
        onIncreaseStock={handleIncreaseStock}
        onDecreaseStock={handleDecreaseStock}
      />
    </div>
  )
}

export default InventoryApp
