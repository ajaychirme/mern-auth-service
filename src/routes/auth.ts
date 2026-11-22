import { AppDataSource } from '../config/data-source'
import { User } from '../entities/User'
import { UserService } from '../services/UserService'
import { AuthController } from './../controllers/AuthController'
import express, { NextFunction, Request, Response } from 'express'
import logger from '../config/logger'
import registerValidator from '../validators/register-validator'

const router = express.Router()
const userRepository = AppDataSource.getRepository(User)
const userService = new UserService(userRepository)

// THIS IS DEPENDENCY INJECTION, WE created class and passing their instance to route., DI means the depncies we need in class will receive using CONSTRUCTOR
const authController = new AuthController(userService, logger)

router.post(
    '/register',
    registerValidator,
    (req: Request, res: Response, next: NextFunction) =>
        authController.register(req, res, next),
)
export default router
