# Patient Health Record Symmetry Analysis

## Overview

This project checks whether a patient health record is symmetric (a palindrome) using a singly linked list.

Example:

```txt
90 → 100 → 90
```

Result:

```txt
true
```

---

# Project Structure

```txt
Patient Health Record
├── src
│   └── healthRecord.js
├── tests
│   └── healthRecord.test.js
├── diagrams
│   └── flowchart.md
├── package.json
├── README.md
└── clarifying-questions.md
```

---

# Features

- Singly linked list
- Symmetry (palindrome) checker
- Normal and edge test cases
- Unit testing with Node.js
- Time and space complexity analysis

---

# Algorithm

1. Find the middle of the linked list
2. Reverse the second half
3. Compare both halves
4. Return true or false

---

# Time and Space Complexity

```txt
Time: O(n)
Space: O(1)
```

---

# Test Cases

## Normal Cases

```txt
90 → 100 → 90       → true
80 → 95 → 95 → 80  → true
70 → 85 → 90       → false
```

## Edge Cases

```txt
[]          → true
[100]       → true
100 → 110   → false
```

---

# Test Results

```txt
tests 6
pass 6
fail 0
```

All tests passed successfully.

---

# Run Project

```bash
npm test
```

---

# Files

## `healthRecord.js`

Contains:

- Node class
- Linked list builder
- Symmetry checking function

## `healthRecord.test.js`

Contains:

- Normal test cases
- Edge test cases

---

# Video Requirements

- Explain the algorithm
- Show diagram/flowchart
- Run test cases
- Explain time and space complexity

This project checks whether a patient health record is symmetric using a singly linked list.

Each node stores one health metric value.

The algorithm first uses slow and fast pointers to find the middle of the list.

Then it reverses the second half of the linked list.

After that, it compares both halves node by node.

If all values match, the function returns true.

Otherwise, it returns false.

The solution runs in O(n) time complexity and O(1) space complexity.

The project also includes unit tests for normal and edge cases.

---

# Author

Bashir Abdulkadir