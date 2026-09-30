// ****
// LeetCode # 852 Peak Index in a Mountain Array 'medium'
// ****
// Binary search without a sorted array 
// an array rises strictly to a single peak and then falls strictly away form it.
// return the index of that peak in O(log n) time
// asked at Amazon, google

let arr = [1, 3, 6, 9, 12, 8, 4, 2];


function peakIndexInMountainArray(arr) {

    // Start of search range
    let lo = 0;

    // End of search range
    let hi = arr.length - 1;

    // Continue until both pointers meet
    while (lo < hi) {

        // Find middle index
        let mid = lo + Math.floor((hi - lo) / 2);

        // Check the slope direction
        // If the array is increasing,
        // the peak is on the right side
        if (arr[mid] < arr[mid + 1]) {
            // Move towards the peak
            lo = mid + 1;
        }

        // If the array is decreasing,
        // the peak is at mid or on the left side
        else {
            // Keep mid because it can be the peak
            hi = mid;
        }
    }

    // When lo and hi meet,
    // they point to the peak index
    return lo;
};


// console.log(peakIndexInMountainArray(arr));
// arr[3] < arr[4]
// 9 < 12✅
