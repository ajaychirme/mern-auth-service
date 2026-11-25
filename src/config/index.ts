import { config } from 'dotenv'
import path from 'path'
//6.3, we used dev script as cross env so whenever we run npm run dev, it will use .env.dev file
config({
    path: path.join(__dirname, `../../.env.${process.env.NODE_ENV}`),
    quiet: true,
})

// why use config file as we need to avoid doing all everywhere process.env, instead use here once and import everywhere
const {
    PORT,
    NODE_ENV,
    DB_HOST,
    DB_PORT,
    DB_USERNAME,
    DB_PASSWORD,
    DB_NAME,
    REFRESH_TOKEN_SECRET,
} = process.env

export const Config = {
    PORT,
    NODE_ENV,
    DB_HOST,
    DB_PORT,
    DB_USERNAME,
    DB_PASSWORD,
    DB_NAME,
    REFRESH_TOKEN_SECRET,
}
