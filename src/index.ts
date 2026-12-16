import express from 'express';
import { handlerReadiness } from './api/readiness.js';
import { middlewareLogResponses } from './middleware/middlewareLogResponses.js';
import { middlewareMetricsInc } from './middleware/middlewareMetricsInc.js';
import { handlerMetrics, handlerReset } from './api/metrics.js';

const app = express()
const PORT = 8080

app.get('/healthz', handlerReadiness)

// for 2-2
app.get('/metrics', handlerMetrics)
app.get('/reset', handlerReset)

app.use(middlewareMetricsInc, middlewareLogResponses);
app.use('/app', express.static("./src/app"))


// for 3-1
// app.get('/api/healthz', handlerReadiness)
// app.get('/api/metrics', handlerMetrics)
// app.get('/api/reset', handlerReset)

// start the server on port
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})