function calculate()
{
    const PrincipalInput=document.getElementById("Principal");
     const RateInput =document.getElementById("rate");
      const YearInput=document.getElementById("year");
       const Total=document.getElementById("total-amount");


      let principal=Number(PrincipalInput.value);
      let rate=Number(RateInput.value/100);
      let year= Number(YearInput.value);
      if(principal<0||isNaN(principal))
      {
        principal=0;
         PrincipalInput.value=0;

      }
      if(rate<0||isNaN(rate))
      {
        rate=0;
        RateInput.value=0;
      }
      if( year<0||isNaN(year))
      {
        year=0;
        YearInput.value=0;

      }

      let result= principal*Math.pow((1+rate/1),1*year);
       Total.textContent=result.toLocaleString("hi-IN",{style:"currency",currency:"INR"});

}