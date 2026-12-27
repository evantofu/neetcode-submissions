/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        let copies = new Map()

        function dfs(n) {
            if (!n) return null
            if (copies.has(n)) return copies.get(n)

            let copy = new Node(n.val)
            copies.set(n, copy)

            for (let neighbor of n.neighbors) {
                copy.neighbors.push(dfs(neighbor))
            }

            return copy
        }

        return dfs(node)
    }
}
