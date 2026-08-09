import React from 'react'

const Products = () => {
  const {id} = useParams();
  const product = products.find((product) => product.id === parseInt(id));
  return (
    <div>
      {product ? (
        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price.toFixed(2)}</p>
        </div>
      ) : (
        <p>Product not found</p>
      )}
    </div>
  )
}

export default Products
