class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        let rows = heights.length
        let cols = heights[0].length

        function bfs(list) {
            let seen = heights.map(row => row.map(() => false))
            for (let [r, c] of list) seen[r][c] = true

            for (let i = 0; i < list.length; i++) {
                let [r, c] = list[i]

                let neighbors = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]

                for (let [nr, nc] of neighbors) {
                    if (nr < 0 || nr > rows - 1 || nc < 0 || nc > cols - 1) continue
                    if (seen[nr][nc]) continue
                    if (heights[nr][nc] < heights[r][c]) continue

                    seen[nr][nc] = true
                    list.push([nr, nc])
                }
            }

            return seen
        }

        let pacificStart = []
        let atlanticStart = []

        for (let r = 0; r < rows; r++) {
            pacificStart.push([r, 0])
            atlanticStart.push([r, cols - 1])
        }
        for (let c = 0; c < cols; c++) {
            pacificStart.push([0, c])
            atlanticStart.push([rows - 1, c])
        }

        let pacific = bfs(pacificStart)
        let atlantic = bfs(atlanticStart)

        let result = []
        for (let r = 0; r < rows; r++) { 
            for (let c = 0; c < cols; c++) {
                if (pacific[r][c] && atlantic[r][c]) {
                    result.push([r, c])
                }
            }
        }

        return result        
    }
}
