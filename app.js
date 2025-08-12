const loaders = require('./loaders/index')
loaders.load()

// const runCronJobs = require('./cronRunner')
// runCronJobs()

const bodyParser = require('body-parser')
const express = require('express')
const helmet = require('helmet')
const cors = require('cors')
const apiRouter_v1 = require('./api/v1/router')/////////////////////////////////////
const errorHandler = require('./middlewares/v1/error.middleware')//////////////////////////////////
const app = express()
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
app.use(helmet())
app.use(cors())
app.use('/uploads', express.static('uploads'))
app.use((req, res, next) => {
    // eslint-disable-next-line
    console.log(`API call detected: ${req.method} ${req.url} handled by worker ${process.pid}`)
    next()
})
app.use('/v1', apiRouter_v1)////////////////////////////////
app.all('/*', function (req, res) { res.send('it is says hello!').end() })
app.use(errorHandler)/////////////////////////////

app.listen(3000)
module.exports = app
