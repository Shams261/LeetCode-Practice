/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function(nums1, nums2) {

    let stack = []
    let map = new Map()

    for(num of nums2){
        while(stack.length > 0 && num > stack[stack.length-1]){
            let smaller = stack.pop()
            map.set(smaller,num)
        }
        stack.push(num)
    }
    while(stack.length>0){
        map.set(stack.pop(),-1)
    }

    return nums1.map(num=>map.get(num))
}

// nums1 = [4,1,2], nums2 = [1,3,4,2]

// [] and ma{}

// [1] > 3>1 yes > map{1>3}
// [3] > 4>3 yes > map{1>3;3>4}
// [4,2]
// map{
//     1;3
//     3;4
//     4;-1
//     2:-1
// }
// -1,3,-1