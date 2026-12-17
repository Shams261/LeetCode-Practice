/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function(nums) {

    let n = nums.length
    let stack = []
    let result = new Array(n).fill(-1)

    for(let i = 0 ; i< 2*n;i++){
        let index = i % n
        while(stack.length > 0 && nums[index] > nums[stack[stack.length-1]]){
            let prev = stack.pop()
            result[prev] = nums[index]
        }

        if(i<n){

            stack.push(index)
        }
    }
    return result
};


// nums = [1,5,3]

// stack = []
// new array = [-1,-1,-1]
// // ttraverse the aaray from 0 to 2*n
// let index = i % n // circular 
// while(stack.length>0 && nums[index] > nums[stack.stck.length-1])

// let prev =. stack.pop()
// result[prev] = nums[index]

// [0] > 

// [5,-1,-1]