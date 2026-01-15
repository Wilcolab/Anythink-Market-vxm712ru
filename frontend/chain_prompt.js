/**
 * Converts a given string into kebab-case.
 * 
 * @param {string} str - The input string to convert.
 * @returns {string} - The kebab-case formatted string.
 * 
 * Examples:
 * toKebabCase("Hello World") => "hello-world"
 * toKebabCase("this_is_a_test") => "this-is-a-test"
 * toKebabCase("kebabCaseExample") => "kebab-case-example"
 * toKebabCase("Another   Example") => "another-example"
 */
function toKebabCase(str) {
    return str
        .replace(/[\s_]+/g, '-') // Replace spaces and underscores with hyphens
        .replace(/([a-z])([A-Z])/g, '$1-$2') // Add hyphen between lowercase and uppercase letters
        .toLowerCase() // Convert the entire string to lowercase
        .replace(/-+/g, '-') // Replace multiple hyphens with a single hyphen
        .replace(/^-|-$/g, ''); // Remove leading and trailing hyphens
}

// Example usage
console.log(toKebabCase("Hello World")); // "hello-world"
console.log(toKebabCase("this_is_a_test")); // "this-is-a-test"
console.log(toKebabCase("kebabCaseExample")); // "kebab-case-example"
console.log(toKebabCase("Another   Example")); // "another-example"