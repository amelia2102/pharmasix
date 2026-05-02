import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
})

export const getStock         = ()               => API.get('/stock')
export const addStock         = (data)           => API.post('/stock', data)
export const updateStock      = (id, data)       => API.put(`/stock/${id}`, data)
export const deleteStock      = (id)             => API.delete(`/stock/${id}`)
export const getPrediction    = (medicine, days) => API.get(`/predict/${medicine}?days=${days}`)
export const getSummary       = ()               => API.get('/report/summary')
export const getMonthly       = (year)           => API.get(`/report/monthly?year=${year}`)
export const getTopMedicines  = (limit = 10)     => API.get(`/report/top-medicines?limit=${limit}`)

export default API