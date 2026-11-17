import app from './app'
import { Config } from './config'

// console.log(Config.PORT)

const startServer = () => {
    const PORT = Config.PORT
    try {
        app.listen(PORT, () => console.log(`Listening to port ${PORT}`))
    } catch (err) {
        console.error(err)
        process.exit(1)
    }
}

startServer()
