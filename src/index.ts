import express from 'express';
import { handlerReadiness } from './api/readiness.js';
import { middlewareLogResponses } from './middleware/middlewareLogResponses.js';
import { middlewareMetricsInc } from './middleware/middlewareMetricsInc.js';
import { handlerMetrics, handlerReset } from './api/metrics.js';

const app = express()
const PORT = 8080

app.get('/api/healthz', handlerReadiness)

app.get('/admin/metrics', handlerMetrics)
app.get('/admin/reset', handlerReset)

app.use(middlewareMetricsInc, middlewareLogResponses);
app.use('/app', express.static("./src/app"))

// start the server on port
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})