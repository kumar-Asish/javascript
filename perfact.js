let i,num=6;
let sum=0;
let temp=num;
for(i=1;i<num;i++){
    if(num%i==0){
                    sum=sum+i;
    }
}
if(temp==sum)
{
    console.log("Enter the number is perfact number");
}
else
{
    console.log("enter the number is not perfact number");
}