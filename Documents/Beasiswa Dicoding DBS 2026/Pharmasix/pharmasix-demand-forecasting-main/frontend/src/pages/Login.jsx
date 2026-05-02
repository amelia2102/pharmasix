import { useState } from 'react'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

function Login() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const res = await api.post('/auth/login', {
        email,
        password
      })

      alert('Login berhasil')
      navigate('/')
    } catch (err) {
      console.error(err)
      alert('Login gagal')
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <h1>Login Apoteker</h1>

      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Masuk</button>
    </form>
  )
}

export default Login;