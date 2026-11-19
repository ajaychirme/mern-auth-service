import app from './app'
import { Config } from './config'
import logger from './config/logger'

// console.log(Config.PORT)

const startServer = () => {
    const PORT = Config.PORT
    try {
        app.listen(PORT, () => {
            logger.warn('Testing warning ....')
            logger.error('Testing error log...')
            logger.error('Nodemon restart testing 1...')
            // IMP => The levels below INFO will not log because we set LEVEL AS INFO so till INFO logs will. be allowed , Check docuemntation
            logger.debug('DEBUG IN LOGGER')
            logger.info('Server is listening on port', { port: PORT })
        })
    } catch (err) {
        console.error('err is', err)
        process.exit(1)
    }
}

startServer()
