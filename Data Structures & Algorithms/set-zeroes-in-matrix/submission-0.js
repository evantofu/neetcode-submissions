class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix) {
        let zeroPos = []

        for (let i = 0; i < matrix.length; i++) {
            for (let j = 0; j < matrix[0].length; j++) {
                if (matrix[i][j] === 0) zeroPos.push([i, j])
            }
        }

        for (let i = 0; i < zeroPos.length; i++) {
            let [row, col] = zeroPos[i]

            for (let i = 0; i < matrix.length; i++) {
                matrix[i][col] = 0
            }
            for (let j = 0; j < matrix[0].length; j++) {
                matrix[row][j] = 0
            }
        }
    }
}
