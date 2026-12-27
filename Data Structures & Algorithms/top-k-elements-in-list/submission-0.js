class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = {}
        for (let num of nums) {
            map[num] = (map[num] || 0) + 1
        }

        let bucket = []
        for (let [num, freq] of Object.entries(map)) {
            bucket[freq] = bucket[freq] || []
            bucket[freq].push(Number(num))
        }

        let result = []
        for (let i = bucket.length - 1; i >= 0; i--) {
            if (bucket[i]) result.push(...bucket[i])
            if (result.length >= k) break
        }

        return result
    }
}
