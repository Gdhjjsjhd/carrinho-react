import React, { useRef, useEffect, useState } from 'react';
import carrinho from './carrin.png';
import './App.css';

const Carrinho = () => {
  const produtos = [
    { id: 1, nome: 'Produto 1', preco: 50 },
    { id: 2, nome: 'Produto 2', preco: 35},
    { id: 3, nome: 'Produto 3', preco: 19.99 },
  ];

  const [ cart, setCart ] = useState([]);
  const [ activeTab, setActiveTab ] = useState('produtos');

  const addToCart = (produto) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === produto.id);
      if (existingItem) {
        return prevCart.map((item) => item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
        );
      } else {
        return [...prevCart, { ...produto, quantidade: 1 }];
      }
    });
  }


  const removeFromCart = (produtoId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== produtoId));
  }

  const updateQuantity = (produtoId, quantidade) => {
    setCart((prevCart) => prevCart.map((item) => item.id === produtoId ? { ...item, quantidade: quantidade } : item));
  }


  const totalPrice = cart.reduce((total, item) => total + item.preco * item.quantidade, 0);

  return(
    <div className="container">
      <header>
        <h1>Carrinho de Compras</h1>
        <div className="cart-icon" onClick={() => setActiveTab('cart')}>
          <img src={carrinho} alt="" />
          <span className="cart-count">
            {cart.length}
          </span>
        </div>
      </header>


      <nav>
        <button onClick={() => setActiveTab('produtos')}>Produtos</button>
        <button onClick={() => setActiveTab('cart')}>Carrinho</button>
      </nav>


      {activeTab === 'produtos' ? (
        <div>
          <h2>Produtos Disponiveis</h2>
          <div className="products-list">
            {produtos.map((produto) => (
              <div key={produto.id} className="product-item">
                <h3>{produto.nome}</h3>
                <p>R$ {produto.preco.toFixed(2)}</p>
                <button onClick={() => addToCart(produto)}>Adicionar ao Carrinho</button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h2>Seu Carrinho</h2>
          {cart.length === 0 ? (
            <p>O carrinho está vazio</p>
          ) : (
            <div>
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <h3>{item.nome}</h3>
                  <p>R$ {item.preco.toFixed(2)} x {item.quantidade}</p>
                  <input 
                    type="number" 
                    min="1" 
                    value={item.quantidade} 
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)} 
                  />
                  <button onClick={() => removeFromCart(item.id)}>Remover</button>
                </div>
              ))}
              <h3>Total: R$ {totalPrice.toFixed(2)}</h3>
            </div>
          )} 
        </div>
      )}
    </div>
  )

}

export default Carrinho;