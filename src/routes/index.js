const { Router } = require('express')
const exampleController = require('./example.js')

// import { saveReqLogs } from '../middlewares';
const router = Router()

router.get('/', (req, res) => res.send('Hello from Tania Backend!'))

router.use('/example', exampleController)
module.exports = router
