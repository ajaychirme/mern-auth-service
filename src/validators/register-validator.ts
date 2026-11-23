import { checkSchema } from 'express-validator'

export default checkSchema({
    email: {
        errorMessage: 'Email is required',
        notEmpty: true,
        //6.12 => sanitizing, keeping input clean by avoiding spaces
        trim: true,
    },
})
