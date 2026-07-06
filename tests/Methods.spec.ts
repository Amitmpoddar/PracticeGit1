import {test,expect} from "@playwright/test";

test("Textbox Methods", async({page})=>{

    await page.goto("https://practice-automation.com/");
    await page.getByRole('link',{name:'Form Fields'}).click();
    await page.getByRole('textbox', {name:'Name'}).pressSequentially("Name1");
    await page.getByRole('textbox', {name:'Password'}).fill("Password1");

    await expect(page.getByRole('heading',{name:'Form Fields'})).toHaveText("Form Fields");
    await expect(page.getByRole('textbox', {name:'Name'})).toHaveValue("Name1");
    await expect(page.getByRole('textbox', {name:'Password'})).toHaveValue("Password1");
})


test("Click Methods" , async({page})=>{

    await page.goto("https://practice-automation.com/")
    await page.getByRole('link', {name:'Click Events'}).click();

    await page.getByRole('button', {name:'Cat'}).click();
    await expect(page.getByRole('heading', {name:'Meow!'})).toHaveText("Meow!");

    await page.getByRole('button',{name:'Dog'}).dblclick();
     await expect(page.getByRole('heading', {name:'Woof!'})).toHaveText("Woof!");

    await page.getByRole('button', {name:"Cow"}).click({button:'right'});
    await page.getByRole('button', {name:"Pig"}).dispatchEvent('click');
     await expect(page.getByRole('heading', {name:'Oink!'})).toHaveText("Oink!");

    
})


test("Radio Button Methods", async({page})=>{

    await page.goto("https://practice-automation.com/");
    await page.getByRole('link',{name:'Form Fields'}).click();
    await page.getByRole('radio', {name:'Red'}).check();
    await expect(page.getByRole('radio', {name:'Red'})).toBeChecked();
     await page.getByRole('radio', {name:'Blue'}).check();
     await expect(page.getByRole('radio', {name:'Red'})).not.toBeChecked();

})

test("Checkbox Methods" , async({page})=>{

    await page.goto("https://practice-automation.com/");
    await page.getByRole('link',{name:'Form Fields'}).click();
    await page.getByRole('checkbox', {name:'Water'}).check();
    await page.getByRole('checkbox', {name:'Milk'}).check();
    await expect(page.getByRole('checkbox', {name:'Water'})).toBeChecked();
    await expect(page.getByRole('checkbox', {name:'Milk'})).toBeChecked();
   await page.getByRole('checkbox', {name:'Water'}).uncheck();
    await page.getByRole('checkbox', {name:'Milk'}).uncheck();
    await expect(page.getByRole('checkbox', {name:'Water'})).not.toBeChecked();
    await expect(page.getByRole('checkbox', {name:'Milk'})).not.toBeChecked();
})


test("Dropdown Methods" , async({page})=>{

     await page.goto("https://practice-automation.com/");
    await page.getByRole('link',{name:'Form Fields'}).click();
    await page.getByRole('combobox',{name:''}).selectOption('yes'); //ByValue
    await page.getByRole('combobox',{name:''}).selectOption('no');   //ByvisibleText
    await  page.getByRole('combobox',{name:''}).selectOption({value:'yes'});    //ByValue
    await   page.getByRole('combobox',{name:''}).selectOption({label:'No'});    //ByVisibleText
    await   page.getByRole('combobox',{name:''}).selectOption({index:2});

    await expect(page.getByRole('combobox',{name:''})).toHaveValue("no");
    await expect(page.getByRole('combobox',{name:''})).not.toHaveValue("yes");
   

    //   await page.locator().selectOption(['option1','option2','option3']);  //To Multiselect dropdown options
    });  


    test("Popup Methods" , async({page})=>{
        
        await page.goto("https://practice-automation.com/");
        await page.getByRole('link', {name:'Popups'}).click();

        page.once('dialog',dailog=>{
           expect(dailog.type()).toEqual('alert');
           expect (dailog.message()).toEqual('Hi there, pal!')
           dailog.accept();
        })
       await page.getByRole('button', {name:'Alert Popup'}).click();

page.once('dialog',dailog=>{
           expect(dailog.type()).toEqual('confirm');
           expect (dailog.message()).toEqual('OK or Cancel, which will it be?')
           dailog.dismiss();
        })


       await page.getByRole('button', {name:'Confirm Popup'}).click();
        await expect(page.getByText('Cancel it is!')).toHaveText("Cancel it is!");
    

    page.once('dialog',dailog=>{
           expect(dailog.type()).toEqual('prompt');
          // expect (dailog.message()).toEqual('Hi there, what's your name?')
           dailog.accept("Thank You");
        })

        await page.getByRole('button',{name:'Prompt Popup'}).click();
    });


    test("Iframe Methods",async({page})=>{

        await page.goto("https://practice-automation.com/");
        await page.getByRole('link',{name:'Iframes'}).click();
    //    const Iframe1= page.frame('top-iframe');  //By Name
    //    await Iframe1?.getByRole('link',{name:'Get started'}).click();
        // const Iframe2= page.frame({url:'https://www.selenium.dev/'});   //By URL
        // await Iframe2?.getByRole('link',{name:'READ MORE '}).click();
        // const Iframe3= page.frameLocator("[title='Playwright']");   //BY ID,class, or any Attribute
        // await expect(Iframe3.getByRole('generic',{name:''})).toHaveText('Playwright');

        const frame =await page.locator('iframe').first().contentFrame();
        frame.getByRole('link',{name:'Get started'}).click(); //directly cliking on element without using name,uel,id,attribute

    })


    test("Multilpe Window Methods", async({page,context})=>{

        await page.goto("https://practice-automation.com/");
        await  page.getByRole('link', {name:'Window Operations'}).click();
        
          const pagepromise=context.waitForEvent('page');
        await page.getByRole('button',{name:'New Tab'}).click();
        const newtab =  await pagepromise;
        await newtab.waitForLoadState();
        await expect(newtab).toHaveURL('https://automatenow.io/');
        await newtab.bringToFront();



        await page.getByRole('button',{name:'Replace Window'}).click();
         await expect(page).toHaveURL('https://automatenow.io/');
         await page.goBack();

         const pagepromise2= context.waitForEvent('page');
         await page.getByRole('button',{name:'New Window'}).click();
         const newwindow= await pagepromise2;
         await newwindow.waitForLoadState();
         await expect(newwindow).toHaveURL('https://automatenow.io/');
         await page.bringToFront();


    })

    test("Mouse Action Method" , async({page})=>{

         await page.goto("https://practice-automation.com/");
         await page.getByRole('link', {name:'Hover'}).click();
         await page.getByText('Mouse over me').hover();

         


    })



