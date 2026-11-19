import { config } from 'dotenv'

config({ quiet: true })

// why use config file as we need to avoid doing all everywhere process.env, instead use here once and import everywhere
const { PORT, NODE_ENV } = process.env

export const Config = {
    PORT,
    NODE_ENV,
}
