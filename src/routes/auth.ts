import { AppDataSource } from '../config/data-source'
import { User } from '../entities/User'
import { UserService } from '../services/UserService'
import { AuthController } from './../controllers/AuthController'
import express, { Request, Response } from 'express'

const router = express.Router()
const userRepository = AppDataSource.getRepository(User)
const userService = new UserService(userRepository)
// THIS IS DEPENDENCY INJECTION, WE created class and passing their instance to route., DI means the depncies we need in class will receive using CONSTRUCTOR
const authController = new AuthController(userService)

router.post('/register', (req: Request, res: Response) =>
    authController.register(req, res),
)
export default router
