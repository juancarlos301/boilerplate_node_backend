const express = require('express')
const routes = require('./src/routes')
const cors = require('cors')
require('./src/database')

const app = express()

const port = process.env.PORT || 5000

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

const corsOptions = {
  origin: process.env.REACT_ENV || '*',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization']
}

app.options('*', cors())
app.use(cors(corsOptions))

app.use('/', routes)

app.listen(port, () => {
  console.log(`Our server is running on port ${port}`)
})
