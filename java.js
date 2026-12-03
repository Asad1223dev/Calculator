const dot=document.querySelector("#dot");
const display=document.querySelector("#display");
const num0Btn=document.querySelector("#btn-0");
const num00Btn=document.querySelector("#btn-00");
const num000Btn=document.querySelector("#btn-000");
const num1Btn=document.querySelector("#btn-1");
const num2Btn=document.querySelector("#btn-2");
const num3Btn=document.querySelector("#btn-3");
const num4Btn=document.querySelector("#btn-4");
const num5Btn=document.querySelector("#btn-5");
const num6Btn=document.querySelector("#btn-6");
const num7Btn=document.querySelector("#btn-7");
const num8Btn=document.querySelector("#btn-8");
const num9Btn=document.querySelector("#btn-9");
const plusBtn=document.querySelector("#btn-plus");
const divisionBtn=document.querySelector("#btn-divide");
const multiplyBtn=document.querySelector("#btn-multiply");
const minusBtn=document.querySelector("#btn-minus");
const clearBtn=document.querySelector("#btn-clear");
const equalBtn=document.querySelector("#btn-eq");
const deleteBtn=document.querySelector("#btn-del");
 

function canAddOperator() {
  const currentText = display.textContent;
  return (
    currentText.includes("+") ||
    currentText.includes("-") ||
    currentText.includes("×") ||
    currentText.includes("÷")
  );
}


    num0Btn.addEventListener("click",function(){
        if(display.textContent==="0")
        {
            display.textContent="0";
            if(display.textContent.length>18)
            {
                return console.error();
                
            }
        }
        else
        {
            display.textContent+="0";
        }
    });

    num00Btn.addEventListener("click",function(){
        if(display.textContent==="0")
        {
            display.textContent="00";
        }
        else
        {
            display.textContent+="00";
        }
    });

      num000Btn.addEventListener("click",function(){
        if(display.textContent==="0")
        {
            display.textContent="000";
        }
        else
        {
            display.textContent+="000";
        }
    });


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

     num3Btn.addEventListener("click",function(){
        if(display.textContent==="0")
            {
                display.textContent="3";
            }
            else
            {
                display.textContent+="3"
            }
     });

     num4Btn.addEventListener("click",function(){
        if(display.textContent==="0")
            {
                display.textContent="4";
            }
            else
            {
                display.textContent+="4"
            }
     });

     num5Btn.addEventListener("click",function(){
        if(display.textContent==="0")
            {
                display.textContent="5";
            }
            else
            {
                display.textContent+="5"
            }
     });

     num6Btn.addEventListener("click",function(){
        if(display.textContent==="0")
            {
                display.textContent="6";
            }
            else
            {
                display.textContent+="6"
            }
     });

     num7Btn.addEventListener("click",function(){
        if(display.textContent==="0")
            {
                display.textContent="7";
            }
            else
            {
                display.textContent+="7"
            }
     });

     num8Btn.addEventListener("click",function(){
        if(display.textContent==="0")
            {
                display.textContent="8";
            }
            else
            {
                display.textContent+="8"
            }
     });

     num9Btn.addEventListener("click",function(){
        if(display.textContent==="0")
            {
                display.textContent="9";
            }
            else
            {
                display.textContent+="9"
            }
     });

     dot.addEventListener("click",function(){
        const lastChar=display.textContent.slice(-1);
        if(display.textContent==="0")
        {
            display.textContent="."
        }
        else if(lastChar!==".")
        {
            display.textContent+="."
        }
     })

     plusBtn.addEventListener("click",function(){
        if(canAddOperator()){
            return;
        }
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

     minusBtn.addEventListener("click",function(){
         if(canAddOperator())
            {
            return;
            }
        const lastChar=display.textContent.slice(-1);
        if(display.textContent==="0")
        {
            display.textContent="0";
        }
        else if(lastChar!=="-")
        {
            display.textContent+="-";
        }
     });

     multiplyBtn.addEventListener("click",function(){
         if(canAddOperator())
         {
            return;
         }
        const lastChar=display.textContent.slice(-1);
        if(display.textContent==="0")
        {
            display.textContent="0";
        }
        else if(lastChar!=="×")
        {
            display.textContent+="×";
        }
     });

     divisionBtn.addEventListener("click",function(){
         if(canAddOperator())
            {
            return;
            }
        const lastChar=display.textContent.slice(-1);
        if(display.textContent==="0")
        {
            display.textContent="0";
        }
        else if(lastChar!=="÷")
        {
            display.textContent+="÷";
        }
     });

     function formatResult(num){
        if (Number.isFinite(num)){
            return "Error";
        }
        return String(Number(num.toFixed(4)));
     }
     equalBtn.addEventListener("click", function () {
       const text = display.textContent;

      if (text.includes("+")) {
      const parts = text.split("+");
      if (parts.length === 2 && parts[1] !== "") {
      display.textContent = Number(parts[0]) + Number(parts[1]);
    }
  } else if (text.includes("-")) {
    const parts = text.split("-");
    if (parts.length === 2 && parts[1] !== "") {
      display.textContent = Number(parts[0]) - Number(parts[1]);
    }
  } else if (text.includes("×")) {
    const parts = text.split("×");
    if (parts.length === 2 && parts[1] !== "") {
      display.textContent = Number(parts[0]) * Number(parts[1]);
    }
  } else if (text.includes("÷")) {
    const parts = text.split("÷");
    if (parts.length === 2 && parts[1] !== "") {
      if (Number(parts[1]) === 0) {
        display.textContent = "Error";
      } else {
          const num= Number(parts[0]) / Number(parts[1]);
        display.textContent=Number(num.toFixed(4));
      }
    }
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






