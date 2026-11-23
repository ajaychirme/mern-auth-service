import { AppDataSource } from './../../src/config/data-source'
import request from 'supertest'
import app from '../../src/app'
import { DataSource } from 'typeorm'
import { User } from '../../src/entities/User'
import { Roles } from '../../src/constants'

describe('POST /auth/register', () => {
    let connection: DataSource
    beforeAll(async () => {
        connection = await AppDataSource.initialize()
    })
    // We need to remove trucate to avoid duplicate data of another test
    beforeEach(async () => {
        await connection.dropDatabase()
        await connection.synchronize()
    })
    // Once all test done, we need to close DB connection
    afterAll(async () => {
        if (connection?.isInitialized) {
            await connection.destroy()
        }
    })
    // dvide groups for happy path OR sad paths of development

    // happy path = given all payload fields
    describe('Given all fields', () => {
        it('should return the 201 status code', async () => {
            // AAA => Arrange Act Assert
            // 1st ARRANGE

            const userData = {
                firstName: 'Ajay',
                lastName: 'C',
                email: 'ajay@mern.space',
                password: 'secret',
            }

            // 2nd ACT => we need to call endpoint, so use SUPERTEST library
            const response = await request(app)
                .post('/auth/register')
                .send(userData)

            // 3rd  ASEERT => Expectation
            expect(response.statusCode).toBe(201)
        })

        it('should return valid json response', async () => {
            // AAA => Arrange Act Assert
            // 1st ARRANGE

            const userData = {
                firstName: 'Ajay',
                lastName: 'C',
                email: 'ajay@mern.space',
                password: 'secret',
            }

            // 2nd ACT => we need to call endpoint, so use SUPERTEST library
            const response = await request(app)
                .post('/auth/register')
                .send(userData)

            // 3rd  ASEERT => Expectation
            expect(response.headers['content-type']).toEqual(
                expect.stringContaining('json'),
            )
        })
        // 6.3 =>
        it('should persist the user in the database', async () => {
            // AAA => Arrange Act Assert
            // 1st ARRANGE

            const userData = {
                firstName: 'Ajay',
                lastName: 'C',
                email: 'ajay@mern.space',
                password: 'secret',
            }

            // 2nd ACT => we need to call endpoint, so use SUPERTEST library
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const response = await request(app)
                .post('/auth/register')
                .send(userData)
            //6.4
            // 3rd  ASEERT => Expectation
            const userRepository = connection.getRepository(User)
            const users = await userRepository.find()
            expect(users).toHaveLength(1)
            expect(users[0].firstName).toBe(userData.firstName)
            expect(users[0].lastName).toBe(userData.lastName)
            expect(users[0].email).toBe(userData.email)
            expect(users[0].id).toBeDefined()
            // expect(users[0].firstName).toBe(userData.firstName)
        })

        it('should return an id of the created user', async () => {
            // Arrange
            const userData = {
                firstName: 'Rakesh',
                lastName: 'K',
                email: 'rakesh@mern.space',
                password: 'password',
            }
            // Act
            const response = await request(app)
                .post('/auth/register')
                .send(userData)

            // Assert
            expect(response.body).toHaveProperty('id')
            const repository = connection.getRepository(User)
            const users = await repository.find()
            expect((response.body as Record<string, string>).id).toBe(
                users[0].id,
            )
        })

        //6.7 => Assigning role

        it('should assign a customer role', async () => {
            // Arrange
            const userData = {
                firstName: 'Rakesh',
                lastName: 'K',
                email: 'rakesh@mern.space',
                password: 'password',
            }
            // Act
            await request(app).post('/auth/register').send(userData)

            // Assert
            const repository = connection.getRepository(User)
            const users = await repository.find()
            expect(users[0]).toHaveProperty('role')
            expect(users[0].role).toBe(Roles.CUSTOMER)
        })

        //8 => password hashing => 6.8

        it('should store hashed password in database', async () => {
            // Arrange
            const userData = {
                firstName: 'Rakesh',
                lastName: 'K',
                email: 'rakesh@mern.space',
                password: 'secret',
            }
            // Act
            await request(app).post('/auth/register').send(userData)

            // Assert
            const repository = connection.getRepository(User)
            const users = await repository.find()
            expect(users[0].password).not.toBe(userData.password)
            //hashed password has length 60 so can check on that, plz read documentation for details
            expect(users[0].password).toHaveLength(60)
            expect(users[0].password).toMatch(/^\$2[a|b]\$\d+\$/)
        })

        // 6.9 Unique email test case

        it('should return 400 status code if email is already exists', async () => {
            // Arrange
            const userData = {
                firstName: 'Rakesh',
                lastName: 'K',
                email: 'rakesh@mern.space',
                password: 'password',
            }
            const userRepository = connection.getRepository(User)
            await userRepository.save({ ...userData, role: Roles.CUSTOMER })

            // Act
            const response = await request(app)
                .post('/auth/register')
                .send(userData)

            const users = await userRepository.find()
            // Assert
            expect(response.statusCode).toBe(400)
            expect(users).toHaveLength(1)
        })
    })
    // Sad path = Some fields are missing =============================

    describe('Fields are missing', () => {
        it('Should return 400 status code email field is missing', async () => {
            const userData = {
                firstName: 'Ajay',
                lastName: 'C',
                email: '',
                password: 'secret',
            }
            // Act

            const response = await request(app)
                .post('/auth/register')
                .send(userData)

            // Assert
            expect(response.statusCode).toBe(400)
            const userRepository = connection.getRepository(User)
            const users = await userRepository.find()
            // we dont want any record with no email, so need count 0
            expect(users).toHaveLength(0)
        })
    })

    // 6.12 => Sanitizig a request

    describe('Fields are not in proper format', () => {
        it('should trim the email field', async () => {
            // Arrange
            const userData = {
                firstName: 'Rakesh',
                lastName: 'K',
                email: '   rakesh@mern.space  ',
                password: 'password',
            }

            // Act
            const response = await request(app)
                .post('/auth/register')
                .send(userData)

            // Assert
            expect(response.statusCode).toBe(201)

            const userRepository = connection.getRepository(User)
            const user = await userRepository.findOneBy({
                email: 'rakesh@mern.space',
            })

            expect(user).not.toBeNull()
            expect(user?.email).toBe('rakesh@mern.space')
        })
    })
})
