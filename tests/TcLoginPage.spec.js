import { POManager } from '../pageobject/POManager'
import { customtest as test,expect } from '../fixture/testfixture'
    
test ('login test case',async({page, testdataForregistration})=>
{
    const pomaneger=new POManager(page)
    const homepage=pomaneger.getHomepage()
    await homepage.goTo()
    await page.pause()
    
    const loginpage=pomaneger.getLoginPage()
    await loginpage.loginToapplication(testdataForregistration.username, testdataForregistration.password)

})
