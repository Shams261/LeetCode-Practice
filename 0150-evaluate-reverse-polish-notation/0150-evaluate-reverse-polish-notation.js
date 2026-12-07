/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function(tokens) {

    let stack = [] //[]

    for(token of tokens){ // ["2","1","+","3","*"]

        if(["+","-","*","/"].includes(token)){

            let b= stack.pop()
            let a= stack.pop()
            let result;

            if(token === "+") result = a+b // 3
            if(token === "-") result = a-b
            if(token === "*") result = a*b
            if(token === "/") result = Math.trunc(a/b)

            stack.push(result) 

        }else{
            stack.push(Number(token))
        }
    }
    return stack.pop()
    
};

//  a b + c *
//   a+b c *
//    (a+b) * (c) 
//    push.stack(a) 
//    push.stack(b)
//    pop(b) pop(a)
//    a+b > push(a+b)