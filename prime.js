let count=0,i;
let n=19;
for(i=0;i<=n;i++)
{
    if(n%i==0)
    {
        count++;
    }
}
if(count==2)
{
    console.log("enter number is prime number");
}
else
{
    console.log("enter number is not prime number");
}