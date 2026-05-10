//  node store one patient's health metric and the next pointer.
export class node{
  constructor(value, next = null){
    this.value = value; //health metric value
    this.next = next; // next node or null.
  }
}

// build a linked list to store the health record of a patient.
export function buildList(values){
  let head = null; // start with an empty list.

  //add values from right to letf.
  for(let i = values.length - 1; i >= 0; i--){ 
    head = new node(values[i], head); // create a new node and link it to the current head.
  }

  return head; // return first node.

}
 // check if health record is symmetric.
export function ishealthRecordSymmetric(head){
  if (!head || !head.next) return true; // empty or one node is symmetric
  let slow = head; // slow pointer
  let fast = head; // fast pointer
  // find the middle of the list.
  while (fast && fast.next) {
    slow = slow.next; // move slow by one step
    fast = fast.next.next; // move fast by two steps
  }
  let pre = null; // previous node for reversing.
  let curr = slow // start reversing from the middle.
  // reverse the second half of the list.
  while (curr) {
    const next = curr.next; // save next node.
    curr.next = pre; // reverse pointer.
    pre = curr; // move pre forward.
    curr = next; // move curr forward.
  }
   let left = head; // start of first half..
   let right = pre; // start of reversed second half.
    // compare both halves.
    while (right) {
      if (left.value !== right.value) return false; // if values differ, not symmetric.
      left = left.next; // move left forward.
      right = right.next; // move right forward.
    }
  return true; // all values matched, symmetric.
}

