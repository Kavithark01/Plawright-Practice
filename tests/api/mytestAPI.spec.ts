import {test,expect} from "@playwright/test"

test("verify GET API Request",async({request})=>{

    const response=await request.get("https://reqres.in/api");
    console.log(await response.json());
    expect(response.status()).toBe(200);
});