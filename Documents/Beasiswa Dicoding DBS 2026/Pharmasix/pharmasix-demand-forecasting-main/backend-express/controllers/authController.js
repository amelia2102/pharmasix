export const login = async (req, res) => {
  const { email, username, password } = req.body

  const userEmail = email || username

  if (userEmail === 'admin@mail.com' && password === '1234') {
    return res.json({ message: 'success' })
  }

  res.status(401).json({ message: 'Invalid credentials' })
}