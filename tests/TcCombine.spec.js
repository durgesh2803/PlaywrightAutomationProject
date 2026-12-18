import { POManager } from '../pageobject/POManager'
import { customtest as test,expect } from '../fixture/testfixture'
    
test ('register test case',async({page, testdataForregistration})=>
{
    const pomaneger=new POManager(page)
    const homepage=pomaneger.getHomepage()
    await homepage.goTo()
    await homepage.clickOnRegisterLink()
    await page.pause()
    
    const registerpage=pomaneger.getRegistrationPage()
    await registerpage.registerUser(
        testdataForregistration.firstname,
        testdataForregistration.lastname,
        testdataForregistration.address,
        testdataForregistration.city, 
        testdataForregistration.state,
        testdataForregistration.zipcode,
        testdataForregistration.phonenumber,
        testdataForregistration.ssn,
        testdataForregistration.username,
        testdataForregistration.password,
        testdataForregistration.confirmpassword
        )
    await registerpage.clickOnRegisterButton()

    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/register.htm')

})

   
test ('login test case',async({page, testdataForregistration})=>
{
    const pomaneger=new POManager(page)
    const homepage=pomaneger.getHomepage()
    await homepage.goTo()
    await page.pause()
    
    const loginpage=pomaneger.getLoginPage()
    await loginpage.loginToapplication(testdataForregistration.username, testdataForregistration.password)

})