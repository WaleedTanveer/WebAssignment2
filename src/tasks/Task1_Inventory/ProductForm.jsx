import { useState } from 'react'
import './ProductForm.css'

function ProductForm({ onAddProduct }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [stock, setStock] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !price || !stock) return

    onAddProduct({
      name: name.trim(),
      price: parseFloat(price),
      stock: parseInt(stock, 10),
    })

    setName('')
    setPrice('')
    setStock('')
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h3 className="product-form__title">Add New Product</h3>
      <div className="product-form__fields">
        <input
          type="text"
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="product-form__input"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="product-form__input product-form__input--small"
          min="0"
          step="0.01"
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="product-form__input product-form__input--small"
          min="0"
        />
        <button type="submit" className="product-form__btn">
          + Add Product
        </button>
      </div>
    </form>
  )
}

export default ProductForm
