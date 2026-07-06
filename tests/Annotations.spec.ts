import {test} from "@playwright/test"

test("test1" , async({page})=>{
    
    console.log("test1 executed");
})

test("test2" , async({page})=>{
    
    console.log("test2 executed");
})


test.skip("test3" , async({page})=>{
    
    console.log("test3 executed");
})

test.fixme("test4" , async({page})=>{
    
    console.log("test4 executed");
})

test.fail("test5" , async({page})=>{
    
    console.log("test5 executed");
})


test.only("test6" , async({page})=>{
    
    console.log("test6 executed");
})