function checkingvalue(num){
    if (num >0) {
        return "Positive";
    } 
    else if (num<0){
        return "Negative";
    }
    else
        {
    return "Zero"}
    }

let result = checkingvalue(-9);
let result1 = checkingvalue(10);
let result2 = checkingvalue(0);
console.log(result);
console.log(result1); 
console.log(result2); 
