class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let set = new Set(nums)
        let streak = 0

        for (let nums of set) {
            if (set.has(nums - 1)) continue
            let curStreak = 1

            while (set.has(nums + 1)) {
                curStreak++
                nums++
            }

            streak = Math.max(streak, curStreak)
        }

        return streak
    }
}
