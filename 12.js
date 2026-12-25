//default parameters//
function employee(name, salary = 3000,department = "IT") {
    console.log("employee name:" + name);
    console.log("salary:"+ salary);
    console.log("deparement:" + department);
}
employee("lakshmi");
employee("pavi" ,3500);

function calculate(amount,gst = 18) {
    let gstamount = amount * gst /100;
    let finalamount = amount + gstamount;
    return finalamount;
}
console.log(calculate(2500));
console.log(calculate(2000, 5));

function average(a,b,c=40) {
    return(a+b+c)/3;
}
    console.log(average(30,20));
    console.log(average(17,20,45));

function greet(name = "guest") {
    console.log(name);
}
greet(undefined);

function greet(name = "guest") {
    console.log(name);
}
greet(null);

function productDetails(productName, quantity = 1) {
    console.log("Product Name: " + productName);
    console.log("Quantity: " + quantity);
}

productDetails("Laptop");
productDetails("Mobile", 3);
productDetails("Headphones", 2);

//function expressions//
const factorial = function(num) {
    let fact = 1;
    for(let i = 1;i <= num;i++) {
        fact = fact * i;
    }
    return fact;
};
console.log(factorial(7));
console.log(factorial(9));

const countletters = function(str) {
    let vowels = 0;
    let consonants = 0;
    
    for (let i = 0; i < str.length; i++) {
        let ch = str[i].toLowerCase();

        if (ch >= "a" && ch <= "z") {
            if ("aeiou".includes(ch)) {
                vowels++;
            } else {
                consonants++;
            }
        }
    }
console.log("vowels:" + vowels);
console.log("consonants:" + consonants);
};

countletters("lakshmi");

const prime = function(num) {
    if (num <= 1) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;        
        }
    }
    return true;
};
console.log(prime(15));
console.log(prime(5));

const removeduplicates = function(arr) {
    return [...new Set(arr)];
};
console.log(removeduplicates([1,2,3,4,2,6,4,5]));
console.log(removeduplicates(["banana","mango","apple","banana","grapes","apple"]));

const secondSmallest = function(arr) {
    let unique = [...new Set(arr)];

    unique.sort(function(a, b) {
        return a - b;
    });

    return unique[1];
};

console.log(secondSmallest([10, 5, 2, 8, 3]));
console.log(secondSmallest([20, 10, 5, 15]));

//callback function//
function filternumbers(arr,callback) {
    for(let num of arr) {
        if(num > 50) {
            callback(num);
        }
    }
} 
function printnumber(num) {
        console.log(num);
}
filternumbers([20,30,0,90,93,87,65,100],printnumber);

function calculator(a, b, callback) {
    callback(a, b);
}

function cal(a, b) {
    console.log("addition:" + (a + b));
    console.log("substraction:" + (a - b));
    console.log("multiplication:" + (a * b));
    console.log("division:" + (a / b));
}
cal(35,40,cal);

function displayuser(username, callback) {
    console.log("username " + username);
    callback(username);
}
function greet(name) {
    console.log("welcome " + name);
}
displayuser("lakshmi",greet);

function calculatesum(arr,callback) {
    sum = 0;
    for(let num of arr){
        sum = sum + num;
    }
    callback(sum);
}
function displayresult(result) {
    console.log("sum:" + result);
}
calculatesum([20,25,34,27],displayresult);

//arrow functions//
