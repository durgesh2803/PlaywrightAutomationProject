import{test,expect} from '@playwright/test'
import { POManager } from '../pageobject/POManager'
import { Homepage } from '../pageobject/Homepage'
import testData from '../utils/data.json'
    
for(const data of testData)
{ 

test (`register ${data.username}`,async({page})=>
{
    const pomaneger=new POManager(page)
    const homepage=pomaneger.getHomepage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()
    
    const registerpage=pomaneger.getRegistrationPage()
    await registerpage.registerUser(
        data.firstname,
        data.lastname,
        data.address,
        data.city,
        data.state,
        data.phonenumber,
        data.ssn,
        data.username,
        data.password,
        data.confirmpassword
        )
    await registerpage.clickOnRegisterButton()

    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')

})
}