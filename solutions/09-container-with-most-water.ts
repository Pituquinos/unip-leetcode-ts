/**
 * LeetCode 11. Container With Most Water
 * Nivel: Medium
 *
 * Calcula el area maxima que puede contener agua usando dos lineas del arreglo.
 */

function maxArea(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let bestArea = 0;

  while (left < right) {
    const width = right - left;
    const currentHeight = Math.min(height[left], height[right]);
    bestArea = Math.max(bestArea, width * currentHeight);

    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return bestArea;
}

// Casos de prueba
console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7])); // 49
console.log(maxArea([1, 1])); // 1
console.log(maxArea([4, 3, 2, 1, 4])); // 16
