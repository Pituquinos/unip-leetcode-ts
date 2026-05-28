/**
 * LeetCode 88. Merge Sorted Array
 * Nivel: Easy
 *
 * Combina dos arreglos ordenados en nums1.
 * nums1 tiene espacio suficiente para contener los elementos de nums2.
 */

function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let i = m - 1;
  let j = n - 1;
  let k = m + n - 1;

  while (j >= 0) {
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k] = nums1[i];
      i--;
    } else {
      nums1[k] = nums2[j];
      j--;
    }

    k--;
  }
}

// Casos de prueba
const nums1A = [1, 2, 3, 0, 0, 0];
merge(nums1A, 3, [2, 5, 6], 3);
console.log(nums1A); // [1, 2, 2, 3, 5, 6]

const nums1B = [1];
merge(nums1B, 1, [], 0);
console.log(nums1B); // [1]

const nums1C = [0];
merge(nums1C, 0, [1], 1);
console.log(nums1C); // [1]