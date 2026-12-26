class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0
        let right = heights.length - 1
        let maximum = 0

        while (left < right) {
            let width = right - left
            let maxArea = Math.min(heights[left], heights[right]) * width

            maximum = Math.max(maximum, maxArea)

            if (heights[left] <= heights[right]) {
                left++
            } else {
                right--
            }
        }

        return maximum
    }
}
