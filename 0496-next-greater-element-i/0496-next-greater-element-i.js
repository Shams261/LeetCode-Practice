/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var nextGreaterElement = function(nums1, nums2) {

    let result = []

    for(num of nums1){
        let index= nums2.indexOf(num)
        let greater = -1

        for(j=index+1;j<nums2.length;j++){
            if(nums2[j]>num){
                greater = nums2[j]
                break
            }
        }
        result.push(greater)
    }
    return result
};


// nums1 = [3,4,1]
// nums2=[1,2,3,5,4]
// [5,-1,2]

