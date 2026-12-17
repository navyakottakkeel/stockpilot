interface Product {
    id:number,
    name:string,
    price:number,
    quantity:number,
    category:string,
    isActive:boolean,
    descripion?:string
}

const product : Product = {
    id:1,
    name: 'Laptop',
    price:50000,
    quantity:50,
    category:'Electronics',
    isActive:true
}