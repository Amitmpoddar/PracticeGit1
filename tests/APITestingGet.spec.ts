import {test,request,APIRequestContext,expect} from "@playwright/test"

let requestContext3:APIRequestContext;

test.beforeAll( async({})=>{
      requestContext3=await request.newContext({
        baseURL:"https://gorest.co.in",
        extraHTTPHeaders:{
            Accept:"application/json"
        }
    })
})
test('Get request test 1', async({request})=>{

   const response1= await request.get('https://gorest.co.in/public/v2/users',{
    headers:{
           Accept:"application/json"
   }
});
   console.log(await response1.json());

})


test('Get request test 3', async({})=>{

    const  requestContext=await request.newContext({
        baseURL:"https://gorest.co.in",
        extraHTTPHeaders:{
            Accept:"application/json"
        }
    });
   const response3= await requestContext.get("/public/v2/users");
   console.log(await response3.json());

})

test('Get request test 4', async({})=>{

    
   const response4= await requestContext3.get("/public/v2/users");
   console.log(await response4.json());

})


test('Get request test 5', async({request})=>{

   const response5= await request.get('/public/v2/users');
   console.log(await response5.json());

})


test('Get request test 6', async({request})=>{

   const response6= await request.get('/public/v2/users/8515391');
   console.log(await response6.json());

})

test('Get request test 7', async({request})=>{

   const response7= await request.get('/public/v2/users?name=Miss Chandranath Gowda&status=inactive');
   console.log(await response7.json());

})


test('Get request test 8', async({request})=>{

   const response8= await request.get('/public/v2/users',{
    params:{
      name: "Miss Chandranath Gowda",
       status:"inactive"

    }
   });
   console.log(await response8.json());

})

test('Get request test 9', async({request})=>{

   const response6= await request.get('/public/v2/users/8515384');
   console.log(await response6.json());
   expect(response6.status()).toBe(200);
   expect(response6.ok).toBeTruthy();
   expect(await response6.json()).toMatchObject({
      
    id: 8515384,
    name: "Bhaasvan Mehra CPA",
    email: 'mehra_cpa_bhaasvan@reilly-hartmann.test',
    gender: 'female',
    status: 'inactive'
  }
   )
        const res= await response6.json();
    expect(res.name).toEqual('Bhaasvan Mehra CPA');
})