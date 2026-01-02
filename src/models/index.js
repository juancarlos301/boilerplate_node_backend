require('dotenv').config()
const fs = require('fs')
const path = require('path')
const Sequelize = require('sequelize')
const mongoose = require('mongoose')

const uri = 'mongodb://127.0.0.1:27017/BOILERPLATE'

mongoose
  .connect(uri)
  .then(() => {
    console.log('✅ Conectado a MongoDB local exitosamente')
  })
  .catch((err) => {
    console.error('❌ Error al conectar a MongoDB:', err)
  })

const basename = path.basename(__filename)

const db = {}

const POSTGRES_DATABASE = process.env.POSTGRES_DATABASE || 'BOILERPLATE'
const POSTGRES_USER = process.env.POSTGRES_USER || 'postgres'
const POSTGRES_PASSWORD = process.env.POSTGRES_PASSWORD || 'juancarlos301'
const POSTGRES_DIALECT = process.env.POSTGRES_DIALECT || 'postgres'
const POSTGRES_HOST = process.env.POSTGRES_HOST || 'localhost'

const sequelize = new Sequelize(POSTGRES_DATABASE, POSTGRES_USER, POSTGRES_PASSWORD, {
  dialect: POSTGRES_DIALECT,
  host: POSTGRES_HOST,
  dialectOptions: {
    ssl:
      process.env.NODE_ENV === 'production'
        ? {
            require: true,
            rejectUnauthorized: false
          }
        : false
  }
})

fs.readdirSync(__dirname)
  .filter((file) => {
    return file.indexOf('.') !== 0 && file !== basename && file.slice(-3) === '.js'
  })
  .forEach((file) => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes)
    db[model.name] = model
  })

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db)
  }
})

db.sequelize = sequelize
db.Sequelize = Sequelize

module.exports = db
