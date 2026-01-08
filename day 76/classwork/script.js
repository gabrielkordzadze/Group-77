// 1) მათემატიკური ობიექტის მეშვეობით კონსოლში გამოიტანეთ რიცხვი PI.
console.log(Math.PI);

// 2) მათემატიკური ობიექტის მეშვეობით კონსოლში გამოიტანეთ random რიცხვი 1-1000 მდე.
console.log(Math.floor(Math.random() * 1000) + 1);

// 3) let, var, const keyword-ების გამოყენებით შექმენით ცვლადები სადაც შეინახავთ თქვენს შესახებ ინფორმაციას, ხოლო შემდეგ კი ამ ცვლადებით ააწყობთ ერთ დიდ წინადადებას. (გამოიყენეთ literal string მეთოდი)
let name1 = "გაბრიელი";
var age = 14;
const hobby = "პროგრამირება";

let sentence = `მე მქვია ${name1}, ვარ ${age} წლის და მიყვარს ${hobby}.`;
console.log(sentence);


// 4) შექმენით 2 ცვლადი. პირველში შეინახება random რიცხვი 1 - 10მდე ხოლო მეორეში random რიცხვი 1 - 30 მდე. თქვენი დავალებაა რომ console-ში გამოიტანოთ პირველი რიცხვი ახარისხებული მეორე რიცხვზე.
let num1 = Math.floor(Math.random() * 10) + 1;   
let num2 = Math.floor(Math.random() * 30) + 1;   

console.log(num1 ** num2);

// 5) შექმენით 3 ცვლადი, თითო ცვლადში შეინახავთ განსხვავებული მონაცემთა ტიპის მნიშნელობას, და შემდეგ კი typeof ოპერატორით შეამოწმებთ ამ ცვლადში შენახული მნიშვნელობების მონაცემთა ტიპებს.

let number = 10;   
let string = "Hello";   
let boolean = true;     

console.log(typeof number);
console.log(typeof string);
console.log(typeof boolean);