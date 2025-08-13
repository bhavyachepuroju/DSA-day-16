function countAnagrams(txt, pat) {
    let count = 0;
    const patLength = pat.length;

    function isAnagram(str1, str2) {
        const sort1 = str1.split('').sort().join('');
        const sort2 = str2.split('').sort().join('');
        return sort1 === sort2;
    }

    for (let i = 0; i <= txt.length - patLength; i++) {
        const window = txt.substring(i, i + patLength);
        if (isAnagram(window, pat)) {
            count++;
        }
    }

    return count;
}

const txt = "forxxorfxdofr";
const pat = "for";
const result = countAnagrams(txt, pat);
console.log("Total anagram occurrences:", result);
