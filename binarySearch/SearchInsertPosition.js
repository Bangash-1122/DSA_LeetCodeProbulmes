// ****
// LeetCode # 35 'easy' Search Insert Position
// ****
// whare lo lands when the target is missing
// Given a sorted array of distinct integers and a target, return the index of the larget.
// if it is not present return the index whare it would be inserted to keep the array sorted.Must run in O(log n).
// Optimized .binary search 
// Asked Amazon, google, microsoft
// O(log n) space O(1);

let arr = [1, 3, 5, 6, 8, 9];

function SearchInsertPosition(arr, target) {

    // Pointer to the beginning of the search range
    let lo = 0;

    // Pointer to the end of the search range
    // Last valid index of the array
    let hi = arr.length - 1;

    // Continue searching while the range is valid
    while (lo <= hi) {

        // Find the middle index of the current search range
        // Math.floor ensures we get an integer index
        let mid = lo + Math.floor((hi - lo) / 2);

        // If the middle element equals the target,
        // return its index because we found it
        if (arr[mid] == target) {
            return mid;

        }
        // If the middle value is smaller than target,
        // the target must be on the right side
        else if (arr[mid] < target) {

            // Move the left pointer after mid
            lo = mid + 1;
        }
        // If the middle value is greater than target,
        // the target must be on the left side
        else {
            // Move the right pointer before mid
            hi = mid - 1;
        }
    }
    // If the target was not found,
    // lo represents the correct insertion position
    return lo;
};


console.log(SearchInsertPosition(arr, 7));
// [1, 3, 5, 6, 7, 8, 9]
//              ↑
//           index 4
