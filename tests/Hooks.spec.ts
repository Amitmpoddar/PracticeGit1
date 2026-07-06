import {test} from  "@playwright/test"

test.beforeAll("BeforeAll", async({})=>{

   console.log("BeforeAll executed")
})




test.beforeEach("BeforeEach", async({})=>{

   console.log("BeforeEach executed")
})

test.afterAll("AfterAll", async({})=>{

   console.log("After all executed");
})

test.afterEach("AfterEach", async({})=>{

   console.log("after each executed")
})

test("Test 5", async({page})=>{

   await  page.goto("https://practice-automation.com/");
   console.log("test 5 executed");
})

test("Test 6", async({page})=>{

   await  page.goto("https://practice-automation.com/");
   console.log("test 6 executed");
})