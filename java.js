const display=document.querySelector("#display");
const num1Btn=document.querySelector("#btn-1");
const num2Btn=document.querySelector("#btn-2");
const plusBtn=document.querySelector("#btn-plus");
const clearBtn=document.querySelector("#btn-clear");
const equalBtn=document.querySelector("#btn-eq");
const deleteBtn=document.querySelector("#btn-del");



    num1Btn.addEventListener("click",function(){
        if(display.textContent==="0")
        {
            display.textContent="1";
        }
        else
        {
            display.textContent+="1";
        }
    });

     num2Btn.addEventListener("click",function(){
        if(display.textContent==="0")
            {
                display.textContent="2";
            }
            else
            {
                display.textContent+="2"
            }
     });

     plusBtn.addEventListener("click",function(){
        const lastChar=display.textContent.slice(-1);
        if(display.textContent==="0")
        {
            display.textContent="0";
        }
        else if(lastChar!=="+")
        {
            display.textContent+="+";
        }
     });

     equalBtn.addEventListener("click",function(){
        const parts=display.textContent.split("+");

        if(parts.length===2 && parts[1] !=="")
        {
            const sum=Number(parts[0])+Number(parts[1]);
            display.textContent=sum;
        }
     });

     clearBtn.addEventListener("click",function(){
        display.textContent="0";
     });

     deleteBtn.addEventListener("click",function(){
        if(display.textContent.length>1)
        {
            display.textContent=display.textContent.slice(0,-1);
        }
        else if(display.textContent.length===1)
        {
            display.textContent="0";
        }
     })






