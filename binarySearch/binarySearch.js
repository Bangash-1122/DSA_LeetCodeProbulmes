// ****
// Binary Search LeetCode # 704 'easy'
// Iterative binary Search
// The canonical template . halve[lo, hi]
// Given a sorted array of distinct integers and a target, return its index, or - 1
// if it is not present.Must run in O(log n);
//  Iterative binary search
// time O(log n), space O(1)
let arr = [-1, 0, 3, 5, 9, 12];


function binarySearch(arr, target) {

    // Starting index
    let lo = 0;

    // Last valid index
    let hi = arr.length - 1;

    // Continue searching while range exists
    while (lo <= hi) {

        // Find middle index
        // Math.floor removes decimal value
        let mid = lo + Math.floor((hi - lo) / 2);

        // Target found
        if (arr[mid] == target) {
            return mid;
        }

        // Target is bigger, search right half
        else if (arr[mid] < target) {
            lo = mid + 1;
        }
        // Target is smaller, search left half
        else {
            hi = mid - 1;
        }
    }


    // Target does not exist
    return -1;
};


// binarySearch([-1, 0, 3, 5, 9, 12], 9)mid = 2 → arr[2]=3
// 3 < 9→ move right

// mid = 4→ arr[4] = 9
// found    4