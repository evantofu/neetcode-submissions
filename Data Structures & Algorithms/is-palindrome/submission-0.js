class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let cleanStr = this.cleanUp(s)

        return this.isPal(cleanStr)
    }

    cleanUp(str) {
        let char = "abcdefghijklmnopqrstuvwxyz1234567890"
        let newStr = ""

        for (let i = 0; i < str.length; i++) {
            let lCase = str[i].toLowerCase()

            if (char.indexOf(lCase) !== -1) {
                newStr+=lCase
            }
        }

        return newStr
    }

    isPal(str) {
        let left = 0
        let right = str.length - 1

        while (left < right) {
            if (str[left] !== str[right]) {
                return false
            }
        
        left++
        right--
        } 
        
        return true
    }
}
