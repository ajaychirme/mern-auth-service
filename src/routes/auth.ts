import { AuthController } from './../controllers/AuthController'
import express, { Request, Response } from 'express'

const router = express.Router()
// THIS IS DEPENDENCY INJECTION, WE created class and passing their instance to route.
const authController = new AuthController()

router.post('/register', (req: Request, res: Response) =>
    authController.register(req, res),
)
export default router
