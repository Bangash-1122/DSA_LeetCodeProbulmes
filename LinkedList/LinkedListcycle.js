// ****
// LeetCode # 141 'easy'  Linked List Cycle
// ****
// Given the head of a singly linked list, determine whether the list contains a cycle,
// meaning some node can be reached again by repeatedly following next pointer.
// ASKED at Amazon, Microsoft, Bloomberg
// Optimized Floyed's two -speed pointers


function hasCycle(head) {

    // Initialize both pointers at the beginning of the linked list
    let slow = head;
    let fast = head;


    // Continue while fast pointer can move two steps
    while (fast !== null && fast.next !== null) {

        // Slow pointer moves one step
        slow = slow.next;


        // Fast pointer moves two steps
        fast = fast.next.next;


        // If both pointers meet, a cycle exists
        if (slow == fast) {
            return true;
        }
    }
};

// // 3 → 2 → 0 → -4
// ↑ | └─────────┘


// Time Complexity: O(n)
// Space Complexity: O(1)

// If fast reaches null, there is no cycle
//     return false;
// }| Pseudocode              | JavaScript                                   |
// | ----------------------- | -------------------------------------------- |
// | slow = head             | `let slow = head`                            |
// | fast = head             | `let fast = head`                            |
// | WHILE condition         | `while(fast !== null && fast.next !== null)` |
// | slow moves 1 step       | `slow = slow.next`                           |
// | fast moves 2 steps      | `fast = fast.next.next`                      |
// | if meet                 | `if(slow == fast)`                           |
// | return true             | `return true`                                |
// | return false after loop | `return false`                               |
