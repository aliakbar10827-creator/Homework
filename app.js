
// 1. Lowercase Name
function lowercaseName(name) {
    return name.toLowerCase();
}
console.log(lowercaseName("ALI AKBAR"));
// Output: "ali akbar"


// 2. Uppercase Shouting
function uppercaseShouting(str) {
    return str.toUpperCase();
}
console.log(uppercaseShouting("hello"));
// Output: "HELLO"


// 3. Count Characters
function countCharacters(str) {
    return str.length;
}
console.log(countCharacters("JavaScript"));
// Output: 10


// 4. First Character
function firstCharacter(str) {
    return str.charAt(0);
}
console.log(firstCharacter("Hello"));
// Output: "H"


// 5. Last Character
function lastCharacter(str) {
    return str.charAt(str.length - 1);
}
console.log(lastCharacter("Hello"));
// Output: "o"


// 6. Find Position of Word
function findPosition(sentence, word) {
    return sentence.indexOf(word);
}
console.log(findPosition("I love apple", "apple"));
// Output: 7


// 7. Extract First Word
function firstWord(sentence) {
    let index = sentence.indexOf(" ");

    if (index === -1) {
        return sentence;
    }

    return sentence.slice(0, index);
}
console.log(firstWord("I love JavaScript"));
// Output: "I"


// 8. Replace a Word
function replaceWord(sentence) {
    return sentence.replace("bad", "good");
}
console.log(replaceWord("JavaScript is bad"));
// Output: "JavaScript is good"


// 9. Replace All Vowels
function replaceVowels(str) {
    return str.replaceAll(/[aeiou]/gi, "*");
}
console.log(replaceVowels("hello"));
// Output: "h*ll*"


// 10. Split Sentence into Words
function splitSentence(sentence) {
    return sentence.split(" ");
}
console.log(splitSentence("I love JavaScript"));
// Output: ["I", "love", "JavaScript"]


// 11. Capitalize First Letter
function capitalizeFirst(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
console.log(capitalizeFirst("javascript"));
// Output: "Javascript"


// 12. Find Second Word
function secondWord(sentence) {
    return sentence.split(" ")[1];
}
console.log(secondWord("I love coding"));
// Output: "love"


// 13. Censor a Word
function censorWord(sentence) {
    return sentence.replaceAll("dumb", "*****");
}
console.log(censorWord("You are dumb"));
// Output: "You are *****"


// 14. Count Words in Sentence
function countWords(sentence) {
    if (sentence.trim() === "") {
        return 0;
    }

    return sentence.trim().split(/\s+/).length;
}
console.log(countWords("I love JavaScript"));
// Output: 3


// 15. Check if Word Exists
function wordExists(sentence, word) {
    return sentence.indexOf(word) !== -1;
}
console.log(wordExists("I love coding", "coding"));
// Output: true


// 16. Extract Domain from Email
function extractDomain(email) {
    return email.slice(email.indexOf("@") + 1);
}
console.log(extractDomain("ali@gmail.com"));
// Output: "gmail.com"


// 17. Reverse Words in Sentence
function reverseWords(sentence) {
    return sentence.split(" ").reverse().join(" ");
}
console.log(reverseWords("I love JavaScript"));
// Output: "JavaScript love I"


// 18. Check Palindrome (Basic)
function isPalindrome(word) {
    let reversed = word.toLowerCase().split("").reverse().join("");

    return word.toLowerCase() === reversed;
}
console.log(isPalindrome("Madam"));
// Output: true


// 19. Count Vowels
function countVowels(str) {
    let count = 0;
    let vowels = "aeiou";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str.charAt(i).toLowerCase())) {
            count++;
        }
    }

    return count;
}
console.log(countVowels("JavaScript"));
// Output: 3


// 20. Alternate Case Converter
function alternateCase(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        if (i % 2 === 0) {
            result += str.charAt(i).toUpperCase();
        } else {
            result += str.charAt(i).toLowerCase();
        }
    }

    return result;
}
console.log(alternateCase("hello"));
// Output: "HeLlO"


// 21. Title Casing a Sentence
function titleCase(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ");
}
console.log(titleCase("i love javascript"));
// Output: "I Love Javascript"


// 22. Remove Duplicate Words
function removeDuplicates(sentence) {
    let words = sentence.split(" ");
    let result = [];

    for (let word of words) {
        let exists = result.some(
            item => item.toLowerCase() === word.toLowerCase()
        );

        if (!exists) {
            result.push(word);
        }
    }

    return result.join(" ");
}
console.log(removeDuplicates("Hello hello world"));
// Output: "Hello world"


// 23. Mask Email Address
function maskEmail(email) {
    let index = email.indexOf("@");
    let username = email.slice(0, index);
    let domain = email.slice(index);

    return username.charAt(0) + "***" + domain;
}
console.log(maskEmail("john.doe@example.com"));
// Output: "j***@example.com"


// 24. Find Most Frequent Word
function mostFrequentWord(sentence) {
    let words = sentence.toLowerCase().match(/\b[a-z]+\b/g) || [];
    let frequency = {};
    let maxCount = 0;
    let result = "";

    for (let word of words) {
        frequency[word] = (frequency[word] || 0) + 1;

        if (frequency[word] > maxCount) {
            maxCount = frequency[word];
            result = word;
        }
    }

    return result;
}
console.log(mostFrequentWord("I love coding and I love JavaScript"));
// Output: "i"


// 25. Abbreviate a Full Name
function abbreviateName(name) {
    let words = name.split(" ");
    let result = "";

    for (let word of words) {
        result += word.charAt(0).toUpperCase() + ".";
    }

    return result;
}
console.log(abbreviateName("John Ronald Reuel Tolkien"));
// Output: "J.R.R.T."


// 26. Check if Anagram
function isAnagram(str1, str2) {
    let first = str1.toLowerCase().replace(/\s/g, "").split("").sort().join("");
    let second = str2.toLowerCase().replace(/\s/g, "").split("").sort().join("");

    return first === second;
}
console.log(isAnagram("listen", "silent"));
// Output: true


// 27. Find All Word Positions
function findAllPositions(sentence, word) {
    let positions = [];
    let text = sentence.toLowerCase();
    let search = word.toLowerCase();

    let index = text.indexOf(search);

    while (index !== -1) {
        positions.push(index);
        index = text.indexOf(search, index + 1);
    }

    return positions;
}
console.log(findAllPositions("Cat and cat are cute", "cat"));
// Output: [0, 8]


// 28. Reverse Each Word
function reverseEachWord(sentence) {
    return sentence
        .split(" ")
        .map(word => word.split("").reverse().join(""))
        .join(" ");
}
console.log(reverseEachWord("Hello World"));
// Output: "olleH dlroW"


// 29. Smart Word Wrap
function wordWrap(sentence, limit) {
    let words = sentence.split(" ");
    let lines = [];
    let currentLine = "";

    for (let word of words) {
        if (currentLine === "") {
            currentLine = word;
        } else if ((currentLine + " " + word).length <= limit) {
            currentLine += " " + word;
        } else {
            lines.push(currentLine);
            currentLine = word;
        }
    }

    if (currentLine !== "") {
        lines.push(currentLine);
    }

    return lines;
}
console.log(wordWrap("I love learning JavaScript", 10));
// Output: ["I love", "learning", "JavaScript"]


// 30. Find Longest Word
function longestWord(sentence) {
    let words = sentence.split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}
console.log(longestWord("I love JavaScript programming"));
// Output: "programming"


// 31. Censor Multiple Bad Words
function censorMultipleWords(sentence, badWords) {
    for (let word of badWords) {
        sentence = sentence.replaceAll(word, "****");
    }

    return sentence;
}
console.log(
    censorMultipleWords("You are dumb and stupid", ["dumb", "stupid"])
);
// Output: "You are **** and ****"


// 32. Detect Repeated Characters
function repeatedCharacters(str) {
    let result = [];

    for (let char of str) {
        if (
            str.indexOf(char) !== str.lastIndexOf(char) &&
            !result.includes(char)
        ) {
            result.push(char);
        }
    }

    return result;
}
console.log(repeatedCharacters("programming"));
// Output: ["r", "g", "m"]


// 33. Compress Repeating Characters
function compressString(str) {
    let result = "";
    let count = 1;

    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i) === str.charAt(i + 1)) {
            count++;
        } else {
            result += str.charAt(i) + count;
            count = 1;
        }
    }

    return result;
}
console.log(compressString("aaabbbcc"));
// Output: "a3b3c2"


// 34. Check Password Strength
function checkPassword(password) {
    let hasLength = password.length >= 8;
    let hasNumber = /[0-9]/.test(password);
    let hasUppercase = /[A-Z]/.test(password);
    let hasLowercase = /[a-z]/.test(password);

    return hasLength && hasNumber && hasUppercase && hasLowercase;
}
console.log(checkPassword("Ali12345"));
// Output: true


// 35. Extract Hashtags
function extractHashtags(post) {
    return post.match(/#[a-zA-Z0-9_]+/g) || [];
}
console.log(extractHashtags("I love #JavaScript and #Coding"));
// Output: ["#JavaScript", "#Coding"]


// 36. CamelCase Converter
function camelCase(sentence) {
    let words = sentence.toLowerCase().split(" ");
    let result = words[0];

    for (let i = 1; i < words.length; i++) {
        result += words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }

    return result;
}
console.log(camelCase("make this camel case"));
// Output: "makeThisCamelCase"


// 37. Parse CSV Line
function parseCSV(line) {
    return line.split(",");
}
console.log(parseCSV("name,age,email"));
// Output: ["name", "age", "email"]


// 38. Custom Split Without Using split()
function customSplit(str) {
    let result = [];
    let word = "";

    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i) === " ") {
            if (word !== "") {
                result.push(word);
                word = "";
            }
        } else {
            word += str.charAt(i);
        }
    }

    if (word !== "") {
        result.push(word);
    }

    return result;
}
console.log(customSplit("I love JavaScript"));
// Output: ["I", "love", "JavaScript"]


// 39. Format Phone Number
function formatPhoneNumber(number) {
    return "(" + number.slice(0, 3) + ") " +
           number.slice(3, 6) + "-" +
           number.slice(6);
}
console.log(formatPhoneNumber("1234567890"));
// Output: "(123) 456-7890"


// 40. Detect Palindromes in Sentence
function findPalindromes(sentence) {
    let words = sentence.toLowerCase().match(/\b[a-z]+\b/g) || [];
    let result = [];

    for (let word of words) {
        let reversed = word.split("").reverse().join("");

        if (word === reversed && word.length > 1) {
            result.push(word);
        }
    }

    return result;
}
console.log(findPalindromes("madam is at civic center"));
// Output: ["madam", "civic"]
