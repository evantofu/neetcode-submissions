class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        let needs = {}
        for (let i = 0; i < numCourses; i++) needs[i] = []
        for (let [a, b] of prerequisites) needs[a].push(b)

        let path = new Set()

        function dfs(course) {
            if (path.has(course)) return false
            if (needs[course].length === 0) return true

            path.add(course)

            for (let pre of needs[course]) {
                if (!dfs(pre)) return false
            }

            path.delete(course)
            needs[course] = []
            return true
        }

        for (let i = 0; i < numCourses; i++) {
            if (!dfs(i)) return false
        }

        return true
    }
}
