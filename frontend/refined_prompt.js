/**
 * Converts a given string to camelCase format.
 *
 * @param {string} input - The input string to be converted.
 * @throws {TypeError} Throws an error if the input is not a string.
 * @returns {string} The camelCase version of the input string. 
 *                   Returns an empty string if the input is empty or contains only separators.
 *
 * @example
 * toCamelCase('convert_to-camel case'); // returns 'convertToCamelCase'
 * toCamelCase('hello world'); // returns 'helloWorld'
 * toCamelCase('foo_bar-baz qux'); // returns 'fooBarBazQux'
 * toCamelCase(''); // returns ''
 * toCamelCase('___---   '); // returns ''
 * toCamelCase('single'); // returns 'single'
 */

/**
 * Converts a given string to dot.case format.
 *
 * @param {string} input - The input string to be converted.
 * @throws {TypeError} Throws an error if the input is not a string.
 * @returns {string} The dot.case version of the input string. 
 *                   Returns an empty string if the input is empty or contains only separators.
 *
 * @example
 * toDotCase('convert_to-dots case'); // returns 'convert.to.dots.case'
 * toDotCase('hello world'); // returns 'hello.world'
 * toDotCase('foo_bar-baz qux'); // returns 'foo.bar.baz.qux'
 * toDotCase(''); // returns ''
 * toDotCase('___---   '); // returns ''
 * toDotCase('single'); // returns 'single'
 */
function toCamelCase(input) {
    // Error handling for non-string inputs
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string');
    }

    // Handle empty strings or strings with only separators
    if (!input || !input.trim()) {
        return '';
    }

    // Split by multiple separators (spaces, hyphens, underscores)
    const words = input
        .split(/[\s\-_]+/)
        .filter(word => word.length > 0);

    // Handle case where no valid words are found
    if (words.length === 0) {
        return '';
    }

    // Convert to camelCase: first word lowercase, rest capitalized
    return words
        .map((word, index) => {
            if (index === 0) {
                return word.toLowerCase();
            }
            return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join('');
}

// Test cases
console.log(toCamelCase('convert_to-camel case')); // 'convertToCamelCase'
console.log(toCamelCase('hello world')); // 'helloWorld'
console.log(toCamelCase('foo_bar-baz qux')); // 'fooBarBazQux'
console.log(toCamelCase('')); // ''
console.log(toCamelCase('___---   ')); // ''
console.log(toCamelCase('single')); // 'single'
function toDotCase(input) {
    // Error handling for non-string inputs
    if (typeof input !== 'string') {
        throw new TypeError('Input must be a string');
    }

    // Handle empty strings or strings with only separators
    if (!input || !input.trim()) {
        return '';
    }

    // Split by multiple separators (spaces, hyphens, underscores)
    const words = input
        .split(/[\s\-_]+/)
        .filter(word => word.length > 0);

    // Convert to dot.case: all words lowercase, joined by dots
    return words
        .map(word => word.toLowerCase())
        .join('.');
}

// Test cases for dot.case
console.log(toDotCase('convert_to-dots case')); // 'convert.to.dots.case'
console.log(toDotCase('hello world')); // 'hello.world'
console.log(toDotCase('foo_bar-baz qux')); // 'foo.bar.baz.qux'
console.log(toDotCase('')); // ''
console.log(toDotCase('___---   ')); // ''
console.log(toDotCase('single')); // 'single'