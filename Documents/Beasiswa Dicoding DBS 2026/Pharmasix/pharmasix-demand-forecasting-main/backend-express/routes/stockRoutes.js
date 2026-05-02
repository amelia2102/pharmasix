import express from 'express'
const router = express.Router()

let stock = [
    {
        id: 1,
        name: 'Paracetamol',
        category: 'Analgesik',
        qty: 100,
        expiredDate: '2026-06-01',
        status: 'normal'
    },
    {
        id: 2,
        name: 'Amoxicillin',
        category: 'Antibiotik',
        qty: 20,
        expiredDate: '2025-05-01',
        status: 'low'
    },
    {
        id: 3,
        name: 'Vitamin C',
        category: 'Suplemen',
        qty: 10,
        expiredDate: '2024-01-01',
        status: 'expired'
    }
]

// GET all
router.get('/', (req, res) => {
    res.json(stock)
})

router.get('/summary', (req, res) => {
    try {
        const total = stock.length

        const lowStock = stock.filter(item => item.qty < 30).length

        const expired = stock.filter(item => {
        if (!item.expiredDate) return false
        return new Date(item.expiredDate) < new Date()
        }).length

        res.json({
        total,
        lowStock,
        expired
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Error summary' })
    }
})

// POST
router.post('/', (req, res) => {
    const newItem = { id: Date.now(), ...req.body }
    stock.push(newItem)
    res.json(newItem)
})

// PUT
router.put('/:id', (req, res) => {
    const id = Number(req.params.id)
    stock = stock.map(item =>
        item.id === id ? { ...item, ...req.body } : item
    )
    res.json({ message: 'updated' })
})

// DELETE
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)
    stock = stock.filter(item => item.id !== id)
    res.json({ message: 'deleted' })
})

export default router