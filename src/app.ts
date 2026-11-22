// file will run bcause we need this for typeorm of db s, check 6.3
import 'reflect-metadata'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import createHttpError, { HttpError } from 'http-errors'
import express, { NextFunction, Request, Response } from 'express'
import logger from './config/logger'
import authRouter from './routes/auth'

const app = express()
app.use(express.json())
app.get('/', (req: Request, res: Response) => {
    // const err = createHttpError(401, "You cannot access this route")
    //  for async, we need to use next(err) instead throw, anything passes in next() will considered as error
    // throw err
    res.send('Welcome to auth service')
})

app.use('/auth', authRouter)

// Keep GLOBAL ERROR HANDLER AT THE LAST of all routes so it wil applicable to all

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((error: HttpError, req: Request, res: Response, next: NextFunction) => {
    logger.error(error.message)
    const statusCode = error.statusCode || 500

    res.status(statusCode).json({
        errors: [
            {
                type: error.name,
                msg: error.message,
                path: '',
                location: '',
            },
        ],
    })
})

export default app
