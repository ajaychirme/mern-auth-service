import { UserService } from './../services/UserService'
import { Response, NextFunction } from 'express'

import { RegisterUserRequest } from '../types'
import { Logger } from 'winston'
import { Roles } from '../constants'
import { validationResult } from 'express-validator'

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
            res.status(201).json({
                id: user.id,
            })
        } catch (err) {
            next(err)
            return
        }
    }
}
