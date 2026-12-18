import { test, expect } from '@playwright/test'

export const customtest = test.extend(
    {
        testdataForregistration:
        {
            firstname: "Monu",
            lastname: "Dutton",
            address: "Address 2",
            city: "Ranch",
            state: "NY",
            zipcode: "54321",
            phonenumber: "0987654321",
            ssn: "1223334444",
            username: "Monu",
            password: "password123",
            confirmpassword: "password123"
        }
    }
)

export {expect}