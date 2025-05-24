import mongoose from 'mongoose'
import dotenv from 'dotenv'
import products from './products.js'
import Product from '../models/Product.js'
import connectDB from '../config/db.js'

dotenv.config()

const importData = async () => {
  try {
    await connectDB()
    await Product.deleteMany()
    await Product.insertMany(products)
    console.log('Data Imported!')
    process.exit()
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

importData()