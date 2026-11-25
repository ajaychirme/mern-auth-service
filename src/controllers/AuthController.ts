import fs from 'fs'
import { UserService } from './../services/UserService'
import { Response, NextFunction } from 'express'
import { JwtPayload, sign } from 'jsonwebtoken'
import { RegisterUserRequest } from '../types'
import { Logger } from 'winston'
import { Roles } from '../constants'
import { validationResult } from 'express-validator'
import path from 'path'
import createHttpError from 'http-errors'
import { Config } from '../config'
export class AuthController {
    userService: UserService
    constructor(
        userService: UserService,
        private logger: Logger,
    ) {
        this.userService = userService
        this.logger = logger
    }
    async register(
        req: RegisterUserRequest,
        res: Response,
        next: NextFunction,
    ) {
        const result = validationResult(req)
        if (!result.isEmpty()) {
            res.status(400).json({ errors: result.array() })
            return
        }

        const { firstName, lastName, email, password } = req.body

        // Avoid logging sensitive information
        this.logger.debug('New request to register a user', {
            firstName,
            lastName,
            email,
            password: '*******',
        })
        try {
            const user = await this.userService.create({
                firstName,
                lastName,
                email,
                password,
                role: Roles.CUSTOMER,
            })
            this.logger.info('User has been registered', { id: user.id })

            //7.3
            // eslint-disable-next-line no-unassigned-vars
            let privateKey: Buffer
            try {
                privateKey = fs.readFileSync(
                    path.join(__dirname, '../../certs/private.pem'),
                )
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (err) {
                const error = createHttpError(
                    500,
                    'Error while reading private key',
                )
                next(error)
                return
            }

            const payload: JwtPayload = {
                sub: String(user.id),
                role: user.role,
            }

            const accessToken = sign(payload, privateKey, {
                algorithm: 'RS256',
                expiresIn: '1h',
                issuer: 'auth-service',
            })
            const refreshToken = sign(payload, Config.REFRESH_TOKEN_SECRET!, {
                algorithm: 'HS256',
                expiresIn: '1Y',
                issuer: 'auth-service',
            })
            res.cookie('accessToken', accessToken, {
                domain: 'localhost',
                sameSite: 'strict',
                maxAge: 1000 * 60 * 60, // 1 hr// valid till 1 hour
                httpOnly: true, // very important
            })

            res.cookie('refreshToken', refreshToken, {
                domain: 'localhost',
                sameSite: 'strict',
                maxAge: 1000 * 60 * 60 * 24 * 365, // 1 hr// valid till 1 hour
                httpOnly: true, // very important
            })
            res.status(201).json({
                id: user.id,
            })
        } catch (err) {
            next(err)
            return
        }
    }
}
