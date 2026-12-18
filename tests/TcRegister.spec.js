/* import {test,expect} from '@playwright/test'
import { Homepage } from '../pageobject/Homepage'
import { RegistrationPage } from '../pageobject/RegistrationPage'

test('register',async({page})=>
{
    const hoemepage=new Homepage(page)
    await hoemepage.goTo()
    await hoemepage.clickOnRegisterLink()
    
    const registerpage=new RegistrationPage(page)
    await registerpage.registerUser('Durgesh','Gupta','Goshainganj','Ayodhya','UP','224141',
        '9876884241','123456','dk31','guru')
    await registerpage.clickOnRegisterButton()

    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')
})
*/

import{test,expect} from '@playwright/test'
import { POManager } from '../pageobject/POManager'
import { Homepage } from '../pageobject/Homepage'
test ('register',async({page})=>
{
    const pomaneger=new POManager(page)
    const homepage=pomaneger.getHomepage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()
    
    const registerpage=pomaneger.getRegistrationPage()
    await registerpage.registerUser('Durgesh','Gupta','Goshainganj','Ayodhya','UP','224141',
        '9876884241','123456','dk32','guru')
    await registerpage.clickOnRegisterButton()

    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')

})