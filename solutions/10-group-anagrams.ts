/**
 * LeetCode 49. Group Anagrams
 * Nivel: Medium
 *
 * Agrupa palabras que son anagramas entre si.
 */

function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const word of strs) {
    const key = word.split("").sort().join("");
    const currentGroup = groups.get(key) ?? [];

    currentGroup.push(word);
    groups.set(key, currentGroup);
  }

  return Array.from(groups.values());
}

// Casos de prueba
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])); // [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]
console.log(groupAnagrams([""])); // [[""]]
console.log(groupAnagrams(["a"])); // [["a"]]
