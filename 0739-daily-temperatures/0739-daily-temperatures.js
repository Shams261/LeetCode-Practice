/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(temperatures) {

    let n = temperatures.length
    let stack = []
    let result = new Array(n).fill(0)

    for(let i=0;i<n;i++){ // [30,60,90]
        while(stack.length > 0 && temperatures[i] > temperatures[stack[stack.length-1]]){
            let prev= stack.pop()
            result[prev] = i - prev
        }
        stack.push(i)
    }
    return result
    
};


// temperatures = [76,77,73,69,74,80]
// o/p=[1,4,2,1,1,0]

// while (stack.length>0 && temperatures[i]>temperatures[stack[stack.length-1]])

// []>[0]
// let prev = stack.pop()
// result[prev] = i-prev

// [1,4,2,1,1,0]