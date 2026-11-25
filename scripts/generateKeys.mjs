import crypto from 'crypto';
import fs from 'fs'

const {publicKey, privateKey} = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
        type: 'pkcs1',
        // this gives provision for private and public key
        format: 'pem',
    },
     privateKeyEncoding: {
        type: 'pkcs1',
        // this gives provision for private and public key
        format: 'pem',
    }

})

console.log("Public key", publicKey)
console.log("Private key", privateKey)

fs.writeFileSync('certs/public.pem', publicKey);
fs.writeFileSync('certs/private.pem', privateKey);