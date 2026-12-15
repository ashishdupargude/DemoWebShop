// import { Locator, Page } from '@playwright/test'

// export class ProductPage {
//     readonly page: Page
//     readonly Bookstab: Locator
//     readonly Selectbook: Locator
//     readonly Addtocart: Locator
//     readonly Selectshopingcart: Locator
//     readonly CountryDropDowm: Locator
//     readonly SelectCheckBox: Locator
//     readonly CheckoutButton: Locator
//     readonly BillingContinue: Locator
//     readonly InStorePickup: Locator
//     readonly ShippingContinue: Locator
//     readonly PaymentContinue: Locator
//     readonly PaymentInfoContinue: Locator
//     readonly ConfirmOrderContinue: Locator
//     readonly ThanksContinue: Locator






//     constructor(page: Page) {
//         this.page = page
//         //this.Bookstab = page.getByRole('link',{name:'BOOKS'})
//         this.Bookstab = page.getByRole('link', { name: 'Books', exact: true }).first()
//         this.Selectbook = page.getByRole('link', { name: 'Computing and Internet', exact: true })
//         this.Addtocart = page.locator('.button-1.add-to-cart-button')
//         this.Selectshopingcart = page.locator('.ico-cart').nth(0)
//         this.CountryDropDowm = page.getByLabel('Country')
//         this.SelectCheckBox = page.locator('#termsofservice').nth(0)
//         this.CheckoutButton = page.locator('.button-1.checkout-button')
//         this.BillingContinue = page.getByRole('button', { name: 'Continue', exact: true })
//         this.InStorePickup = page.getByRole('checkbox', { name: 'In-Store Pickup', exact: true })
//         this.ShippingContinue = page.getByRole('button', { name: 'Continue', exact: true })
//         this.PaymentContinue = page.locator('.button-1.payment-method-next-step-button')
//         this.PaymentInfoContinue = page.locator('.button-1.payment-info-next-step-button')
//         this.ConfirmOrderContinue = page.locator('.button-1.confirm-order-next-step-button')
//         this.ThanksContinue = page.locator('.button-2.order-completed-continue-button')


//         // this.ContinueButton = page
//         //     .getByRole('listitem')
//         //     .filter({ has: page.getByRole('heading', { name: 'Payment method' }) })
//         //     .getByRole('button', { name: 'Continue', exact: true })




//     }

//     async clickonBookslink() {
//         await this.Bookstab.click()
//     }
//     async clickonBook() {
//         await this.Selectbook.click()

//     }
//     async clickAddToCart() {
//         await this.Addtocart.click()

//     }
//     async clickOnShoppingCart() {
//         await this.Selectshopingcart.click()

//     }
//     async selectCountry() {
//         await this.CountryDropDowm.selectOption({ label: 'India' })
//     }
//     async clickOnCheckBox() {
//         await this.SelectCheckBox.check()

//     }
//     async clickOnCheckOutButton() {
//         await this.CheckoutButton.click()
//     }
//     async BillingContinueButton() {
//         await this.BillingContinue.click()
//     }
//     async ClickInStorePickup() {
//         await this.InStorePickup.check()

//     }
//     async ShippingContinueButtonNew() {
//         await this.ShippingContinue.click()
//     }
//     async PaymentContinueButton() {
//         await this.PaymentContinue.click()
//     }
//     async PaymentContinueInfoButton(){

//         await this.PaymentInfoContinue.click()
//     }
//     async ConfirmOrderButton(){
//         await this.ConfirmOrderContinue.click()

//     }
//     async ThanksContinueButton(){
//         await this.ThanksContinue.click()

//     }



// }


import { Locator, Page } from '@playwright/test'

export class ProductPage {
    readonly page: Page
    readonly Bookstab: Locator
    readonly Selectbook: Locator
    readonly Addtocart: Locator
    readonly Selectshopingcart: Locator
    readonly CountryDropDowm: Locator
    readonly SelectCheckBox: Locator
    readonly CheckoutButton: Locator
    readonly Jewelrytab: Locator
    readonly JewellryAddtocart: Locator
    readonly ComputerTab: Locator
    readonly DesktopsTab: Locator
    readonly SimpleComputer: Locator
    readonly ProcessorSlow: Locator
    readonly ShoppingCartCount: Locator



    constructor(page: Page) {
        this.page = page

        this.Bookstab = page
            .getByRole('link', { name: 'Books', exact: true })
            .first()

        this.Selectbook = page.getByRole('link', {
            name: 'Computing and Internet',
            exact: true
        })

        this.Addtocart = page.locator('.button-1.add-to-cart-button')

        this.Selectshopingcart = page.locator('.ico-cart').nth(0)

        this.CountryDropDowm = page.getByLabel('Country')

        //this.SelectCheckBox = page.locator('#termsofservice').nth(0)

        this.SelectCheckBox = page.locator('#termsofservice')

        this.CheckoutButton = page.locator('.button-1.checkout-button')

        // this.Jewelrytab = page.getByRole('link', { name: 'Jewelry', exact: true })
        // this.Jewelrytab = page.locator('a[href="/jewelry"]')
        this.Jewelrytab = page.locator('ul.top-menu').getByRole('link', { name: 'Jewelry', exact: true })
        this.JewellryAddtocart = page.locator('.button-2.product-box-add-to-cart-button').nth(1)

        //this.ComputerTab = page.locator('.inactive').getByRole('link', { name: 'Computers' })

        this.ComputerTab = page.locator('a[href="/computers"]').first()

        //this.ComputerTab = page.locator('ul.top-menu').getByRole('link', { name: 'Computers', exact: true })

        //this.DesktopsTab = page.locator('.sub-category-item').getByRole('link',{name:'Desktops'})

        this.DesktopsTab = page.getByRole('link', { name: 'Desktops', description: 'Show products in category Desktops', exact: true })
        this.SimpleComputer = page.getByRole('link', { name: 'Simple Computer', exact: true })
        this.ProcessorSlow = page.locator('.option-list').getByRole('radio', { name: 'Slow' })
        //this.ProcessorSlow = page.getByRole('radio', { name: 'Slow' }).nth(0)

        //this.ProcessorSlow = page.getByLabel('Slow', { exact: true })
        this.ShoppingCartCount = page.locator('.cart-qty')

        // awit page.getRole('button',{name: 'login'})
        // await page.getByRole('button',{name:' searchbox'})

    }



    async clickonBookslink() {
        await this.Bookstab.click()
    }

    async clickonBook() {
        await this.Selectbook.click()
    }

    // async clickAddToCart() {
    //     await this.Addtocart.click()
    // }

    async clickAddToCart() {
        await this.Addtocart.click()

        await this.page.locator('.bar-notification')
            .filter({ hasText: 'The product has been added to your shopping cart' })
            .waitFor({ state: 'visible' })
    }


    // async clickOnShoppingCart() {
    //     await this.Selectshopingcart.click()
    // }

async clickOnShoppingCart() {
    await this.Selectshopingcart.click()
    await this.page.waitForURL(/cart/)
}

    async selectCountry() {
        await this.CountryDropDowm.selectOption({ label: 'India' })
    }

    // async clickOnCheckBox() {
    //     await this.SelectCheckBox.check()
    // }

    async clickOnCheckBox() {
    await this.SelectCheckBox.waitFor({ state: 'visible' })
    await this.SelectCheckBox.check()
}

    async clickOnCheckOutButton() {
        await this.CheckoutButton.click()
    }

    async clickonJewelrylink() {

        await this.Jewelrytab.click()
    }
    // async clickonJAddtoCart() {
    //     await this.JewellryAddtocart.click()

    // }

    async clickonJAddtoCart() {
    await this.JewellryAddtocart.click()

    await this.page.locator('.bar-notification')
        .filter({
            hasText: 'The product has been added to your shopping cart'
        })
        .waitFor({ state: 'visible' })
}

    async clickonComputers() {

        await this.ComputerTab.click()
    }
    async clickonDesktopTab() {
        await this.DesktopsTab.click()
    }

    async clickOnSimpleComputer() {

        await this.SimpleComputer.click()
    }

    // async selectProcessor() {

    //     await this.ProcessorSlow.check()

    // }

    async selectProcessor(processor: string) {
        await this.page.getByLabel(processor, { exact: true }).check()
    }
    // async getShoppingCartCount() {
    //     return await this.ShoppingCartCount.textContent()
    // }

    async getShoppingCartCount(): Promise<string> {
        return (await this.ShoppingCartCount.textContent())?.trim() ?? ''
    }

    async verifyProductInCart(productName: string) {
    const product = this.page.locator('.cart-item-row')
        .getByRole('link', {
            name: productName,
            exact: true
        })

    await product.waitFor({ state: 'visible' })
}


}