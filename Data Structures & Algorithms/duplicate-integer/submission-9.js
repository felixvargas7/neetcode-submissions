/*
What the question is asking:
Return true if a value within an array appears more than once, false otherwise 

Handwalk:
nums = [1, 2, 3, 4, 4]

[1, 2, 3, 4, 4]
 ^
First index is checked, but since it is the first, it automatically gets stored 

[1, 2, 3, 4, 4]
    ^
Second index is checked, since it isn't same value as first num, continue

[1, 2, 3, 4, 4]
       ^
Third index checked, isn't same value as any previous values, continue

[1, 2, 3, 4, 4]
          ^
Fourth index checked, is a new value, continue

[1, 2, 3, 4, 4]
             ^
Fifth index checked, is equal to one of the values previously, return true

Algorithm:
    function(array) {
        stored collection of numbers seen
        loop to iterate through all indexes in array
            add first value into colletion
            iterate through following indexes, checking if value is in collection
                if so, return true
                once finished loop and if no value matches, return false

    }

Data Structure:
I want to use a hash map because I want to stored values that I will check eventually.
A hash map is the best time efficient way to store these values (O(1) time complexity)
*/

class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const duplicates = new Set();
        for (const num of nums) {
            if (duplicates.has(num)) {
                return true;
            }
            duplicates.add(num);
        }
        return false;
}
}
