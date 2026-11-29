import api from './api'

// Retrieve all runs
export const getAllRuns = () => api.get('/api/runs')

// Retrieve a run by ID
export const getRunById = (id) => api.get(`/api/runs/${id}`)

// Retrieve runs by date
export const getRunsByDate = (date) => api.get(`/api/runs/date/${date}`)

// Create an easy run
export const createEasyRun = (run) => api.post('/api/runs/easy', run)

// Create a tempo run
export const createTempoRun = (run) => api.post('/api/runs/tempo', run)

// Create an interval run
export const createIntervalRun = (run) => api.post('/api/runs/interval', run)

// Create a long run
export const createLongRun = (run) => api.post('/api/runs/long', run)

// Delete a run
export const deleteRun = (id) => api.delete(`/api/runs/${id}`)