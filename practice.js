const fs=require("fs");


//writefile 

// fs.writeFile("example.txt","Tech Asish",(err)=>{
//     if(err)
//     {
//         console.log(err)
//     }
// });

// readfile

// fs.readFile('example.txt','utf-8',(err,data)=>{
//     if(err)
//     {
//         console.log(err)
//         return
//     }
//     console.log("File Data: " +data)
// });

// delete file
fs.unlink("example.txt",(err)=>{
    if(err)
    {
        console.log(err)
    }
})
