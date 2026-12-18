export class LoginPage{
    constructor(page)
    {
        this.page=page

        this.UserName=page.locator("//input[@name='username']")
        this.Password=page.locator("//input[@name='password']")
        this.LoginButton=page.locator("//input[@value='Log In']")
    }

    async loginToapplication(username,password)
    {
        await this.UserName.fill(username)
        await this.Password.fill(password)
        await this.LoginButton.click()
    }
}