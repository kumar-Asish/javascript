// fetch("https://dummyjson.com/products")
// .then((res)=>res.json())
// .then((data)=>console.log(data))



fetch("https://dummyjson.com/products/add",{
    method:'POST',
    body: JSON.stringify({
        title:'BMW Pencil',
        category:'stationary'
    })
})
.then(res=>res.json())
.then(console.log)