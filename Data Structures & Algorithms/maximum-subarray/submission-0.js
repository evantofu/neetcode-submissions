class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        let curMax = nums[0]
        let max = nums[0]

        for (let i = 1; i < nums.length; i++) {
            curMax = Math.max(nums[i], curMax + nums[i])
            max = Math.max(curMax, max)
        }

        return max
    }
}
