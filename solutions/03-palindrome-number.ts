/**
 * LeetCode 9. Palindrome Number
 * Nivel: Easy
 *
 * Determina si un número entero es palíndromo.
 * Un número es palíndromo si se lee igual de izquierda a derecha
 * y de derecha a izquierda.
 */

function isPalindrome(x: number): boolean {
  if (x < 0) {
    return false;
  }

  const text = x.toString();
  let left = 0;
  let right = text.length - 1;

  while (left < right) {
    if (text[left] !== text[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

// Casos de prueba
console.log(isPalindrome(121)); // true
console.log(isPalindrome(-121)); // false
console.log(isPalindrome(10)); // false
console.log(isPalindrome(1221)); // true