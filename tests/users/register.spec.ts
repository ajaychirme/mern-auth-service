import request from 'supertest'
import app from '../../src/app'

describe('POST /auth/register', () => {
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

            // 3rd  ASEERT => Expectation
        })
    })
    // Sad path = Some fields are missing
})
