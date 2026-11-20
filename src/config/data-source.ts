import 'reflect-metadata'
import { DataSource } from 'typeorm'

import { Config } from '.'
import { User } from '../entities/User'

//6.3
export const AppDataSource = new DataSource({
    type: 'postgres',
    host: Config.DB_HOST,
    port: Number(Config.DB_PORT),
    username: Config.DB_USERNAME,
    password: Config.DB_PASSWORD,
    database: Config.DB_NAME,
    // This is ok for dev, test but make false for production, this will sync without migration.
    synchronize: Config.NODE_ENV === 'dev' || Config.NODE_ENV === 'test',
    // Logging for debug purpose
    logging: false,
    // Entities means documents/tables made in database
    entities: [User],
    migrations: [],
    subscribers: [],
})
