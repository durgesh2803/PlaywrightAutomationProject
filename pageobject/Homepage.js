
export class Homepage
{
    constructor(page)
    {
        this.page=page
        this.registerLink=page.getByRole('link', { name: 'Register' })
    }
    async goTo()
    {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm')
    }
    async clickOnRegisterLink()
    {
        await this.registerLink.click()
    }
}