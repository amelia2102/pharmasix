import React from 'react';
import { useEffect, useState } from 'react'
import api from '../services/api'

function Stock() {
  const [stock, setStock] = useState([])

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const res = await api.get('/stock')
        setStock(res.data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchStock()
  }, [])

  return (
    <div>
      <h1>Manajemen Stok</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Nama</th>
            <th>Kategori</th>
            <th>Stok</th>
            <th>Expired</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {stock.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.qty}</td>
              <td>{item.expiredDate}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Stock;