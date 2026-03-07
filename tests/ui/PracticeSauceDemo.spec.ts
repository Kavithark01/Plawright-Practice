import {test, expect} from  '@playwright/test'

test.afterEach( async({page}, testInfo)=>{
    if(testInfo.status!== testInfo.expectedStatus){
        await page.screenshot({
                path:'screenshots/${testInfo.title}.png',
                fullPage:true
            });
    }
});

test.beforeEach("Verify Login for SauceLabs", async({page})=>{
    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();
    await expect(page).toHaveTitle("Swag Labs");
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    
});
test("printProductNames", async({page})=>{
    const products=page.locator(".inventory_item_name");
    await expect(products).toHaveCount(6);
    const names=await products.allTextContents();
    console.log(names);
    //print all the product names
    for(let i=0;i<await products.count();i++)
        console.log(await products.nth(i).textContent());
});
test("Add Item to cart",async({page})=>{
    
    const removeButton=page.locator(".inventory_item_name")
        .filter({ hasText: "Sauce Labs Backpack" })
        .getByRole('button', { name:'Remove' })

    if(await removeButton.isVisible())
    {
        await page.locator(".shopping_cart_badge").click();
        await expect(page.locator(".inventory_item_name")
                        .filter({hasText:"Sauce Labs Backpack"}))
                        .toBeVisible();
        console.log("Product is added to cart already");
        await page.locator(".continue-shopping")
                .click();
    }
    else
    {
        await page.locator(".inventory_item")
        .filter({ hasText: "Sauce Labs Backpack" })
        .getByRole('button', { name:'Add to cart' }).click();
    }

});
test("PrintPriceOfProduct",async({page})=>{
    //print price value of product
    const price = await page.locator(".inventory_item")
            .filter({hasText:"Sauce Labs Backpack"})
            .locator(".inventory_item_price")
            .textContent();
    console.log("price of the item",price);
});
test("Handling Drop Down",async({page})=>{
//Handling Drop Down
    await page.locator(".product_sort_container")
            .selectOption('lohi');
     const prices=await page.locator(".inventory_item_price").allTextContents();
     const  actual=prices.map(p=>parseFloat(p.replace("$","")));
     const sorted=[...actual].sort((a,b)=>a-b);
    expect(actual).toEqual(sorted);
     console.log("Actual Prices",actual);     

});
