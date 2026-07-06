import {test,request,APIRequestContext,expect} from "@playwright/test"









test('Post Method 1',async({request})=>{

    const res =await request.post('public/v2/users', {
        data:{
            "name": "Tenali Ramakrishna",
             "email": "tenali@example.com",
              "gender": "male",
               "status": "active"
        }
    })

    console.log(await res.json());

});
