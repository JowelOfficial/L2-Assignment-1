
function formatValue(value: string | number | boolean): string | number | boolean | undefined {
    if(typeof value === 'string'){
        return value.toUpperCase()
    }else if(typeof value === 'number'){
        return value*10
    }else if(typeof value === 'boolean'){
        return !value
    }
}




const getLength = (value:  string | any[]):number | undefined =>{
    if(typeof value === 'string'){
        return value.length;
    }else if(Array.isArray(value)){
        return value.length;
    }
}





class Person {
    name: string;
    age: number;

    constructor(name: string, age: number){
        this.name = name,
        this.age = age
    }

     getDetails(): string{
        return(`'Name: ${this.name}, Age: ${this.age}'`);
    }
}





type Item = {
    title: string;
    rating: number;

}

const filterByRating = (items: Item[]):Item[] => {
    return items.filter(item => item.rating >= 4)
  
    
}




type User = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

const filterActiveUsers = (users : User[]):User[] =>{
   return users.filter(user => user.isActive === true)
}






interface Book {
title: string;
author: string;
publishedYear: number;
isAvailable: boolean;

}

const printBookDetails = (book : Book):string | undefined=>{
    if(book.isAvailable === true){
        return (`Title: ${book.title}, Author: ${book.author}, PublishYear: ${book.publishedYear}, Availabe: Yes`)
    }else if(book.isAvailable === false){
        return (`Title: ${book.title}, Author: ${book.author}, PublishYear: ${book.publishedYear}, Availabe: No`)
    }
}





const getUniqueValues = (valueone: (string | number)[], valuetwo: (string | number)[]): (string | number)[] =>{
    const uniqueResult: (string | number)[] = [];
    let uniqueResultIdx = 0;

    const resultIncludes = (value: string | number):boolean =>{
        for(let i = 0; i < uniqueResultIdx; i++){
            if (uniqueResult[i] === value){
                return true
            }
        }
        return false;
    }
      for (let i = 0; i < valueone.length; i++) {
        if (!resultIncludes(valueone[i])) {
            uniqueResult[uniqueResultIdx] = valueone[i];
            uniqueResultIdx++;
        }
    }
        for (let i = 0; i < valuetwo.length; i++) {
        if (!resultIncludes(valuetwo[i])) {
            uniqueResult[uniqueResultIdx] = valuetwo[i];
            uniqueResultIdx++;
        }
    }

    return uniqueResult;
}




type Product = {
    name: string;
    price: number;
    quantity: number;
    discount?: number; 
};

const calculateTotalPrice = (products: Product[]): number => {
    if (products.length === 0) return 0;

    return products.reduce((total, product) => {
        const withOutDisPrice = product.price * product.quantity;

       let withDisPrice: number;

       if (product.discount !== undefined) {
       const discountAmount = withOutDisPrice * (product.discount / 100);
       withDisPrice = withOutDisPrice - discountAmount;
       } else {
       withDisPrice = withOutDisPrice;
       }


        return total + withDisPrice;
    }, 0);
};

