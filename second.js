const product={
    title: "Ball Pen",
    rating: 4,
    offer: 5,
    price: 270,
}
const profile={
    username: "@mayukhkhan",
    isFollow: false,
    followers: 123,  
};
console.log(typeof profile("followers"))
//this is a single line comment
/*this is a multi 
line comment*/
console.log("hello world")
/*this is a code that prints hello world*/
//arithmetic operaters
let a=5;
let b=2;
console.log("a+b=",a+b);
console.log("a=",a,"b=",b);
console.log("a-b=",a-b);
console.log("a*b=",a*b);
console.log("a/b=",a/b);
a=a+1;//a=6
console.log("a=",a);
a++;
console.log("a=",a);
console.log("a++=",a++)
console.log("a=",a);
console.log("a--",a--);
a-=4;//a=a-4
a/=4;//a=a/4
a**=4;//a=a**4
console.log("a==b",a==b);//false
console.log("a!=b",a!=b);//true
console.log("a<b",a<b);
let cond1=a>b;
let cond2= a===6;
console.log("cond1 and cond2",cond1 && cond2);
for(let i=1;i<=5;i++){
    console.log("javascript");
    }
console.log("loop has ended");
//for-of loop
let str="Mayukh";
let size=0;
for(let i of str){
    console.log("i=",i);
    size++;
}
console.log("size of string",size);
for(let key in product){
    console.log("key=",key,"value=",product[key]);
}
let stri="Mayukh";
//template literals
let sentence='this is a template literal';
let obj={
    item: "pen",
    price: 10,
};
console.log("the cost of",obj.item,"is",obj.price,"rupees")
let output='the cost of ${obj.item} is ${obj.price} tupees';
console.log(output);
onsole.log(typeof sentence);

let strin="apna colledge";
console.log(strin.trim());



