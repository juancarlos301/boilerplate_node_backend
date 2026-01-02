const { Router } = require('express')
const {
  exampleController
} = require('../controllers')

const router = Router()
router.get('/', exampleController)
