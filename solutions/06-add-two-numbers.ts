/**
 * LeetCode 2. Add Two Numbers
 * Nivel: Medium
 *
 * Suma dos numeros representados por listas enlazadas en orden inverso.
 * Cada nodo contiene un digito y el resultado se devuelve en el mismo formato.
 */

class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

function addTwoNumbers(
  l1: ListNode | null,
  l2: ListNode | null
): ListNode | null {
  const dummy = new ListNode();
  let current = dummy;
  let carry = 0;

  while (l1 !== null || l2 !== null || carry > 0) {
    const value1 = l1?.val ?? 0;
    const value2 = l2?.val ?? 0;
    const sum = value1 + value2 + carry;

    carry = Math.floor(sum / 10);
    current.next = new ListNode(sum % 10);
    current = current.next;

    l1 = l1?.next ?? null;
    l2 = l2?.next ?? null;
  }

  return dummy.next;
}

function buildList(values: number[]): ListNode | null {
  const dummy = new ListNode();
  let current = dummy;

  for (const value of values) {
    current.next = new ListNode(value);
    current = current.next;
  }

  return dummy.next;
}

function listToArray(node: ListNode | null): number[] {
  const values: number[] = [];

  while (node !== null) {
    values.push(node.val);
    node = node.next;
  }

  return values;
}

// Casos de prueba
console.log(listToArray(addTwoNumbers(buildList([2, 4, 3]), buildList([5, 6, 4])))); // [7, 0, 8]
console.log(listToArray(addTwoNumbers(buildList([0]), buildList([0])))); // [0]
console.log(listToArray(addTwoNumbers(buildList([9, 9, 9]), buildList([1])))); // [0, 0, 0, 1]
