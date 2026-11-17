import winston from 'winston'
import { Config } from '.'

const logger = winston.createLogger({
    // IMP => The levels below INFO will not log because we set LEVEL AS INFO so till INFO logs will. be allowed , Check documentation and app.ts comment
    level: 'info',
    defaultMeta: {
        serviceName: 'auth-service',
    },
    transports: [
        // If we want to logs in file
        new winston.transports.File({
            level: 'info',
            dirname: 'logs',
            filename: 'combined.log',
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
            silent: Config.NODE_ENV === 'test',
        }),
        // Only ERROR logs want in file, use following
        new winston.transports.File({
            level: 'error',
            dirname: 'logs',
            filename: 'error.log',
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
            silent: Config.NODE_ENV === 'test',
        }),
        // If we want logs in consoles
        new winston.transports.Console({
            level: 'info',
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
            // By default silent is false, true means this log will be silented and no consoles will be visible now as above logger was for console, we generally keep it true when TESTINg so use NODE_ENV here from ENV
            silent: Config.NODE_ENV === 'test',
        }),
    ],
})

export default logger
