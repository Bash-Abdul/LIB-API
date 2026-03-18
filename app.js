// const express = require('express');
// const userRouter = require('./routes/userRoute')
import express from 'express'
import errorHandler from './middleware/errorHandler.js';

// import booksRouter from './routes/books.routes.js'
// import membersRouter from './routes/member.routes.js'

import { bookRouter, memberRouter, reviewRouter } from './container.js';

const app = express();

app.use(express.json())

  

app.use('/books', bookRouter)
app.use('/members', memberRouter)
app.use('/reviews', reviewRouter)

app.use(errorHandler)

export default app

