type PracticeSpec = {
  title: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  prompt: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string;
  hints: string[];
  approach: string;
  cases: Array<[string, string]>;
};

const definitions: PracticeSpec[] = [
  {
    title: "Sum the Signal Values", category: "Arrays", difficulty: "easy",
    prompt: "A sensor sends a row of signed readings. Return their total.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the sum.", constraints: "1 to 100,000 readings; each fits a signed 32-bit integer.",
    hints: ["Parse every token as an integer.", "Accumulate the values in one pass."], approach: "A single pass with a running total takes O(n) time and O(1) extra space.",
    cases: [["1 2 3 4", "10"], ["-5 7 2", "4"], ["0", "0"], ["100 -100 50", "50"]]
  },
  {
    title: "Count Values Above a Cutoff", category: "Arrays", difficulty: "easy",
    prompt: "Given readings and a cutoff, count how many readings are strictly greater than the cutoff.",
    inputFormat: "Line 1: space-separated integers. Line 2: cutoff integer.", outputFormat: "One integer: the count.", constraints: "At least one reading.",
    hints: ["The comparison is strict: equal values do not count."], approach: "Count values that satisfy the predicate during one scan.",
    cases: [["2 8 5 1\n5", "2"], ["-1 0 3\n0", "1"], ["-3 -2 -1\n-2", "1"], ["1 1 1\n1", "0"]]
  },
  {
    title: "Second Distinct Maximum", category: "Arrays", difficulty: "easy",
    prompt: "Return the second-largest distinct value. The input is guaranteed to contain at least two distinct values.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the second distinct maximum.", constraints: "2 to 100,000 values.",
    hints: ["Duplicate maximum values should not occupy both ranks.", "Track the largest and second-largest distinct values."], approach: "Maintain two distinct maxima in one pass, or sort a set of values.",
    cases: [["8 3 8 5", "5"], ["-3 -3 -8 -4", "-4"], ["1 9", "1"], ["5 5 6 6 3", "5"]]
  },
  {
    title: "Move Zeroes to the End", category: "Arrays", difficulty: "easy",
    prompt: "Move every zero to the end while preserving the relative order of all nonzero values.",
    inputFormat: "One line of space-separated integers.", outputFormat: "The transformed values, space-separated.", constraints: "At least one value.",
    hints: ["Collect nonzero values first, then append the required zeroes."], approach: "A stable write pointer can compact nonzero values in place, then fill the suffix with zeroes.",
    cases: [["0 1 0 3 12", "1 3 12 0 0"], ["4 0 0 -1", "4 -1 0 0"], ["0 0", "0 0"], ["5 1 2", "5 1 2"]]
  },
  {
    title: "Rotate a Row Right", category: "Arrays", difficulty: "easy",
    prompt: "Rotate the list to the right by k positions. Rotations may wrap around more than once.",
    inputFormat: "Line 1: space-separated integers. Line 2: nonnegative integer k.", outputFormat: "Rotated values, space-separated.", constraints: "At least one value; k may exceed the list length.",
    hints: ["Reduce k modulo the list length.", "A split and concatenate is enough."], approach: "Use k modulo n, then concatenate the final k values before the prefix.",
    cases: [["1 2 3 4 5\n2", "4 5 1 2 3"], ["7 8\n3", "8 7"], ["1 2 3\n0", "1 2 3"], ["9\n100", "9"]]
  },
  {
    title: "Longest Rising Segment", category: "Arrays", difficulty: "easy",
    prompt: "Find the length of the longest contiguous segment whose values increase strictly from left to right.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the maximum segment length.", constraints: "At least one value.",
    hints: ["A decrease or tie starts a new segment."], approach: "Track the current increasing run and its maximum length in O(n) time.",
    cases: [["1 3 5 4 7", "3"], ["5 4 3", "1"], ["2 2 3", "2"], ["1", "1"]]
  },
  {
    title: "Find the Missing Zero-Based Value", category: "Arrays", difficulty: "easy",
    prompt: "The list contains distinct values from 0 through n with exactly one missing. Return the missing value.",
    inputFormat: "One line of space-separated integers from the range 0..n.", outputFormat: "One integer: the missing value.", constraints: "Input has n values and represents 0..n.",
    hints: ["Compare the expected range total with the actual total, or use a set."], approach: "Subtract the input sum from n(n+1)/2, or locate the missing value with a set.",
    cases: [["3 0 1", "2"], ["0 1", "2"], ["9 6 4 2 3 5 7 0 1", "8"], ["0", "1"]]
  },
  {
    title: "First Value Seen Twice", category: "Arrays", difficulty: "easy",
    prompt: "Scan from left to right and return the first value whose second occurrence is encountered. Return -1 if all values are unique.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the repeated value, or -1.", constraints: "At least one value.",
    hints: ["A set can tell whether a value has already appeared."], approach: "Insert values into a set as you scan; stop at the first value already present.",
    cases: [["2 1 3 5 3 2", "3"], ["1 2 3 4", "-1"], ["5 5 1", "5"], ["1 3 3 1", "3"]]
  },
  {
    title: "Products at Every Other Position", category: "Arrays", difficulty: "medium",
    prompt: "For each position, return the product of every input value except the value at that position. Do not divide by the total product.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One product per position, space-separated.", constraints: "At least one value; products fit signed 64-bit integers.",
    hints: ["Build prefix products and suffix products.", "Zero values need no special-case division."], approach: "Combine the product to the left and right of each index in O(n) time.",
    cases: [["1 2 3 4", "24 12 8 6"], ["-1 1 0 -3 3", "0 0 9 0 0"], ["0 0 2", "0 0 0"], ["7", "1"]]
  },
  {
    title: "Maximum Contiguous Total", category: "Arrays", difficulty: "medium",
    prompt: "Choose a nonempty contiguous segment with the largest possible sum and return that sum.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the maximum segment sum.", constraints: "At least one value.",
    hints: ["At each position, either extend the previous segment or start a new one."], approach: "Kadane's algorithm computes the best ending-at-index sum and global maximum in O(n).",
    cases: [["-2 1 -3 4 -1 2 1 -5 4", "6"], ["5 4 -1 7 8", "23"], ["-8 -3 -6", "-3"], ["1", "1"]]
  },
  {
    title: "Merge Two Ordered Rows", category: "Arrays", difficulty: "easy",
    prompt: "Combine two ascending integer lists into one ascending list. Keep duplicate values.",
    inputFormat: "Line 1 and line 2: ascending, space-separated integers.", outputFormat: "All values in ascending order, space-separated.", constraints: "Each input list has at least one value.",
    hints: ["Use one pointer for each list."], approach: "Repeatedly append the smaller next value; finish by appending the remaining suffix.",
    cases: [["1 3 5\n2 4 6", "1 2 3 4 5 6"], ["1 2 2\n2 3", "1 2 2 2 3"], ["-3 0\n-2 4", "-3 -2 0 4"], ["7\n1 9", "1 7 9"]]
  },
  {
    title: "Compact a Sorted Row", category: "Arrays", difficulty: "easy",
    prompt: "Remove repeated values from an ascending list and return each distinct value once, in ascending order.",
    inputFormat: "One line of ascending, space-separated integers.", outputFormat: "Distinct values, space-separated.", constraints: "At least one value.",
    hints: ["Only compare each value with the last value you kept."], approach: "A single pass over sorted values produces the distinct sequence in O(n).",
    cases: [["1 1 2 2 3", "1 2 3"], ["4 4 4", "4"], ["-2 -2 0 5 5", "-2 0 5"], ["1", "1"]]
  },
  {
    title: "Count Pairs at a Target", category: "Hashing", difficulty: "easy",
    prompt: "Count index pairs i < j whose two values sum to the target. Different pairs of duplicate values count separately.",
    inputFormat: "Line 1: space-separated integers. Line 2: target integer.", outputFormat: "One integer: the pair count.", constraints: "At least one value.",
    hints: ["For each value x, count earlier values equal to target - x."], approach: "A frequency map counts complements seen so far in O(n) expected time.",
    cases: [["1 5 7 -1 5\n6", "3"], ["2 8 2 8\n10", "4"], ["1 2 3\n20", "0"], ["0 0 0\n0", "3"]]
  },
  {
    title: "Best Gain After a Starting Day", category: "Arrays", difficulty: "easy",
    prompt: "Given daily prices, choose an earlier day to buy and a later day to sell. Return the largest positive gain, or 0 if no gain is possible.",
    inputFormat: "One line of space-separated prices.", outputFormat: "One integer: the maximum gain.", constraints: "At least one nonnegative price.",
    hints: ["Track the lowest price seen before each day."], approach: "Scan once while tracking the minimum prior price and best difference.",
    cases: [["7 1 5 3 6 4", "5"], ["9 7 4 1", "0"], ["1 2", "1"], ["5 1 8", "7"]]
  },
  {
    title: "Value Appearing in the Majority", category: "Arrays", difficulty: "easy",
    prompt: "Return the value that occurs more than half the time. Such a value is guaranteed to exist.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the majority value.", constraints: "The list has a guaranteed majority value.",
    hints: ["A frequency map works; the Boyer-Moore vote method uses constant space."], approach: "Count frequencies or cancel different values pairwise with a vote counter.",
    cases: [["3 2 3", "3"], ["2 2 1 1 1 2 2", "2"], ["-1 -1 4", "-1"], ["7 7 7 2 3", "7"]]
  },
  {
    title: "Largest Fixed-Window Sum", category: "Sliding Window", difficulty: "easy",
    prompt: "Find the largest sum among all contiguous windows of exactly k values.",
    inputFormat: "Line 1: space-separated integers. Line 2: window size k.", outputFormat: "One integer: the maximum window sum.", constraints: "1 <= k <= number of values.",
    hints: ["Compute the first window, then subtract the outgoing value and add the incoming value."], approach: "A rolling sum evaluates all fixed-size windows in O(n).",
    cases: [["1 4 2 10 23 3 1 0 20\n4", "39"], ["100 200 300 400\n2", "700"], ["-1 -2 -3\n2", "-3"], ["5 7 9\n3", "21"]]
  },
  {
    title: "Inclusive Range Total", category: "Prefix Sums", difficulty: "easy",
    prompt: "Return the sum from index left through index right, including both endpoints. Indices are zero-based.",
    inputFormat: "Line 1: space-separated integers. Line 2: left and right indices.", outputFormat: "One integer: the inclusive range sum.", constraints: "0 <= left <= right < list length.",
    hints: ["A direct loop is enough for one query; prefix sums help with many queries."], approach: "Sum the selected slice directly, or subtract two prefix totals.",
    cases: [["1 2 3 4 5\n1 3", "9"], ["-2 3 1\n0 2", "2"], ["7\n0 0", "7"], ["1 2 3\n2 2", "3"]]
  },
  {
    title: "Unique Shared Values", category: "Hashing", difficulty: "easy",
    prompt: "Return the distinct values present in both lists, sorted ascending.",
    inputFormat: "Line 1 and line 2: space-separated integers.", outputFormat: "Shared distinct values in ascending order, space-separated.", constraints: "Each list has at least one value.",
    hints: ["Use sets for membership and remove duplicates from the result."], approach: "Intersect two sets and sort the result.",
    cases: [["1 2 2 3\n2 2 4", "2"], ["4 5\n1 2", ""], ["3 3 1\n3 1", "1 3"], ["-1 0 2\n2 -1 2", "-1 2"]]
  },
  {
    title: "Closest Reading to Zero", category: "Arrays", difficulty: "easy",
    prompt: "Return the value with the smallest absolute value. If values tie, return the numerically smaller value.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the closest value.", constraints: "At least one value.",
    hints: ["Compare absolute values, then use the numeric value as the tie-breaker."], approach: "Choose the minimum value under the key (absolute value, value).",
    cases: [["-4 2 1", "1"], ["4 -4", "-4"], ["-8 3 -2", "-2"], ["0 1 -1", "0"]]
  },
  {
    title: "Count Segments with a Target Total", category: "Prefix Sums", difficulty: "medium",
    prompt: "Count contiguous segments whose values add up to target. Segments must contain at least one value.",
    inputFormat: "Line 1: space-separated integers. Line 2: target integer.", outputFormat: "One integer: the number of matching segments.", constraints: "Values may be negative or zero.",
    hints: ["A prefix sum p forms a target segment when an earlier prefix equals p - target."], approach: "Track prefix-sum frequencies to count all matching segments in O(n).",
    cases: [["1 1 1\n2", "2"], ["1 2 3\n3", "2"], ["1 -1 0\n0", "3"], ["-1 -1 1\n0", "1"]]
  },
  {
    title: "Reverse a Character Row", category: "Strings", difficulty: "easy",
    prompt: "Reverse the characters in the supplied string without changing any character.",
    inputFormat: "One line containing a string.", outputFormat: "The characters in reverse order.", constraints: "The string may contain letters, digits, or spaces.",
    hints: ["A two-pointer swap or a reversed string operation works."], approach: "Reverse the character sequence in O(n) time.",
    cases: [["hello", "olleh"], ["a", "a"], ["code lab", "bal edoc"], ["12345", "54321"]]
  },
  {
    title: "Count Vowels", category: "Strings", difficulty: "easy",
    prompt: "Count the letters a, e, i, o, and u in a line, ignoring letter case. Treat y as a consonant.",
    inputFormat: "One line containing text.", outputFormat: "One integer: the vowel count.", constraints: "Text may contain spaces and punctuation.",
    hints: ["Convert each character to lowercase before checking membership."], approach: "Scan once and count characters in the vowel set.",
    cases: [["Learning to code", "6"], ["AEIOU", "5"], ["rhythm", "0"], ["Hello, World!", "3"]]
  },
  {
    title: "Normalize and Check a Palindrome", category: "Strings", difficulty: "easy",
    prompt: "Check whether a line reads the same forward and backward after ignoring spaces, punctuation, and letter case. Output YES or NO.",
    inputFormat: "One line of text.", outputFormat: "YES if normalized text is a palindrome; otherwise NO.", constraints: "Compare letters and digits only.",
    hints: ["Keep only alphanumeric characters, lowercase them, then compare from both ends."], approach: "Normalize the string and use two pointers to test symmetry.",
    cases: [["A man, a plan, a canal: Panama", "YES"], ["hello", "NO"], ["No lemon, no melon", "YES"], ["0P", "NO"]]
  },
  {
    title: "First Non-Repeating Character", category: "Strings", difficulty: "easy",
    prompt: "Return the zero-based index of the first character that appears exactly once. Return -1 if none exists.",
    inputFormat: "One line containing a string.", outputFormat: "One integer: the first unique character index, or -1.", constraints: "String length may be up to 100,000.",
    hints: ["Count characters first, then scan in original order."], approach: "Build a frequency map and make a second pass to find the first count of one.",
    cases: [["leetcode", "0"], ["loveleetcode", "2"], ["aabb", "-1"], ["swiss", "1"]]
  },
  {
    title: "Encode Character Runs", category: "Strings", difficulty: "easy",
    prompt: "Replace each consecutive run with its character followed by the run length. For example, a run of three x characters becomes x3.",
    inputFormat: "One line containing a nonempty string.", outputFormat: "The run-length encoded string.", constraints: "The input contains no line breaks.",
    hints: ["Track the current character and how many times it repeats."], approach: "Scan runs and append each character with its count.",
    cases: [["aaabbc", "a3b2c1"], ["xyz", "x1y1z1"], ["qqqq", "q4"], ["aabccccaa", "a2b1c4a2"]]
  },
  {
    title: "Check Whether Two Lines Are Anagrams", category: "Strings", difficulty: "easy",
    prompt: "Determine whether two lines contain the same letters with the same multiplicities. Ignore spaces and letter case. Output YES or NO.",
    inputFormat: "Line 1 and line 2: strings to compare.", outputFormat: "YES if the normalized letter counts match; otherwise NO.", constraints: "Inputs contain English letters and spaces.",
    hints: ["Normalize case and whitespace, then compare character frequencies."], approach: "Count normalized letters in each line and compare the frequency maps.",
    cases: [["listen\nsilent", "YES"], ["Dormitory\nDirty room", "YES"], ["hello\nworld", "NO"], ["aab\nabb", "NO"]]
  },
  {
    title: "Reverse Word Order", category: "Strings", difficulty: "easy",
    prompt: "Reverse the order of words in a line, collapse repeated whitespace, and join the result with one space.",
    inputFormat: "One line containing words separated by optional whitespace.", outputFormat: "Words in reverse order with single spaces.", constraints: "Words contain no internal spaces.",
    hints: ["Split on whitespace, discard empty pieces, reverse, and join."], approach: "Tokenize the words, reverse the token list, and join with one space.",
    cases: [["the sky is blue", "blue is sky the"], ["  code   every day  ", "day every code"], ["single", "single"], ["one two", "two one"]]
  },
  {
    title: "Shared Starting Prefix", category: "Strings", difficulty: "easy",
    prompt: "Find the longest prefix shared by every word in the list. Return an empty line if no prefix is shared.",
    inputFormat: "Line 1: word count n. Next n lines: one word per line.", outputFormat: "The longest shared prefix.", constraints: "1 <= n <= 200; words contain lowercase letters.",
    hints: ["Compare characters at each position until a word differs or ends."], approach: "Shrink a candidate prefix as each word is compared, or scan columns across all words.",
    cases: [["3\nflower\nflow\nflight", "fl"], ["2\ncat\ncar", "ca"], ["3\napple\nbanana\nkiwi", ""], ["1\nsolo", "solo"]]
  },
  {
    title: "Count Words in a Note", category: "Strings", difficulty: "easy",
    prompt: "Count whitespace-separated words in the supplied line. Repeated spaces do not create empty words.",
    inputFormat: "One line of text.", outputFormat: "One integer: the word count.", constraints: "Whitespace separates words.",
    hints: ["Trim the line before splitting on one or more whitespace characters."], approach: "Split on whitespace and count nonempty tokens.",
    cases: [["write clean code", "3"], ["  many   spaces here ", "3"], ["one", "1"], ["two words", "2"]]
  },
  {
    title: "Keep First Character Occurrences", category: "Strings", difficulty: "easy",
    prompt: "Remove later repeats of characters while preserving the order of their first occurrences.",
    inputFormat: "One line containing a string.", outputFormat: "The string with duplicate characters removed.", constraints: "Character comparison is case-sensitive.",
    hints: ["Track characters already emitted in a set."], approach: "Append a character only on its first visit, preserving scan order.",
    cases: [["programming", "progamin"], ["banana", "ban"], ["AaA", "Aa"], ["abc", "abc"]]
  },
  {
    title: "Longest Word Length", category: "Strings", difficulty: "easy",
    prompt: "Return the length of the longest whitespace-separated word in the line. Return 0 when the line has no words.",
    inputFormat: "One line of text.", outputFormat: "One integer: the longest word length.", constraints: "Words are separated by whitespace.",
    hints: ["Split into words and take the maximum length."], approach: "Measure each token once and keep the maximum.",
    cases: [["learn algorithms daily", "11"], ["tiny supercomputer", "13"], ["a bb ccc", "3"], ["  spaced  ", "6"]]
  },
  {
    title: "Compare Version Numbers", category: "Strings", difficulty: "medium",
    prompt: "Compare two dot-separated nonnegative version strings. Ignore leading zeroes in each numeric component and missing trailing components count as zero. Return -1, 0, or 1.",
    inputFormat: "Line 1 and line 2: version strings.", outputFormat: "-1 if the first is smaller, 0 if equal, or 1 if larger.", constraints: "Each component fits a signed 32-bit integer.",
    hints: ["Parse each component as an integer and pad the shorter list with zeroes."], approach: "Compare numeric components left to right, treating absent components as zero.",
    cases: [["1.01\n1.001", "0"], ["1.0.1\n1", "1"], ["1.2.0\n1.10", "-1"], ["0.1\n0.1.0", "0"]]
  },
  {
    title: "Balanced Bracket Sequence", category: "Stacks", difficulty: "easy",
    prompt: "Check whether every opening bracket in a string is closed by the same kind of bracket in the correct order. The input contains only (), {}, and []. Output YES or NO.",
    inputFormat: "One line containing a bracket string.", outputFormat: "YES if balanced; otherwise NO.", constraints: "String length may be up to 100,000.",
    hints: ["Push opening brackets; each closing bracket must match the stack top."], approach: "A stack checks nested bracket pairs in O(n) time.",
    cases: [["({[]})", "YES"], ["([)]", "NO"], ["((", "NO"], ["{}[]()", "YES"]]
  },
  {
    title: "Next Greater Value to the Right", category: "Stacks", difficulty: "medium",
    prompt: "For each value, find the first strictly greater value to its right. Use -1 when no greater value exists.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One answer per input value, space-separated.", constraints: "At least one value.",
    hints: ["A monotonic decreasing stack can resolve values when a larger value arrives."], approach: "Scan right to left, removing stack values that are not greater than the current value.",
    cases: [["2 1 2 4 3", "4 2 4 -1 -1"], ["1 3 2", "3 -1 -1"], ["5 4 3", "-1 -1 -1"], ["1", "-1"]]
  },
  {
    title: "Evaluate a Postfix Expression", category: "Stacks", difficulty: "medium",
    prompt: "Evaluate a valid postfix expression containing nonnegative integers and the operators +, -, *, and /. Division truncates toward zero.",
    inputFormat: "One line of space-separated integer tokens and operators.", outputFormat: "One integer: the expression value.", constraints: "The expression is valid and intermediate results fit signed 32-bit integers.",
    hints: ["Push numbers; for an operator, pop the right operand then the left operand."], approach: "Use a stack to evaluate operands in O(n) time.",
    cases: [["2 3 +", "5"], ["5 1 2 + 4 * + 3 -", "14"], ["8 2 /", "4"], ["7 3 -", "4"]]
  },
  {
    title: "Cancel Adjacent Matching Pairs", category: "Stacks", difficulty: "easy",
    prompt: "Repeatedly remove adjacent equal characters until no such pair remains. Return the final string.",
    inputFormat: "One line containing lowercase letters.", outputFormat: "The reduced string; it may be empty.", constraints: "String length may be up to 100,000.",
    hints: ["When a new character matches the stack top, remove the top."], approach: "A character stack performs all cancellations in one pass.",
    cases: [["abbaca", "ca"], ["azxxzy", "ay"], ["aaaa", ""], ["abccba", ""]]
  },
  {
    title: "Normalize a Unix Path", category: "Stacks", difficulty: "medium",
    prompt: "Simplify an absolute Unix-style path. A single dot means stay, a double dot moves up one directory when possible, and repeated slashes are ignored.",
    inputFormat: "One absolute path line.", outputFormat: "The normalized absolute path.", constraints: "The path starts with '/'.",
    hints: ["Split on slashes and store directory names in a stack."], approach: "Ignore empty and dot components, pop for dot-dot, and join remaining names under '/'.",
    cases: [["/a/./b/../../c/", "/c"], ["/home//foo/", "/home/foo"], ["/../", "/"], ["/a/../../b", "/b"]]
  },
  {
    title: "Most Frequent Value", category: "Hashing", difficulty: "easy",
    prompt: "Return the value with the greatest frequency. If several values tie, return the numerically smallest one.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the selected value.", constraints: "At least one value.",
    hints: ["Count values, then compare by frequency and numeric value."], approach: "Build a frequency map and select the key with maximum count, breaking ties by minimum value.",
    cases: [["4 1 4 2 1 4", "4"], ["8 3 8 3", "3"], ["-1 -1 2 2 4", "-1"], ["5", "5"]]
  },
  {
    title: "Answer Frequency Queries", category: "Hashing", difficulty: "easy",
    prompt: "For each query value, report how many times it occurs in the data row.",
    inputFormat: "Line 1: data integers. Line 2: query integers.", outputFormat: "One frequency per query, in query order, space-separated.", constraints: "Each row contains at least one integer.",
    hints: ["Build one frequency map from the data row."], approach: "Count data values once, then answer each query in O(1) expected time.",
    cases: [["1 2 2 3 2\n2 4 1", "3 0 1"], ["5 5 5\n5 5", "3 3"], ["-1 0 -1\n0 -1 7", "1 2 0"], ["9\n9", "1"]]
  },
  {
    title: "Longest Substring Without Repeats", category: "Sliding Window", difficulty: "medium",
    prompt: "Find the length of the longest substring in which no character appears more than once.",
    inputFormat: "One line containing a string.", outputFormat: "One integer: the maximum substring length.", constraints: "String length may be up to 100,000.",
    hints: ["Move a left boundary forward when a repeated character enters the window."], approach: "A sliding window with last-seen positions computes the result in O(n).",
    cases: [["abcabcbb", "3"], ["bbbbb", "1"], ["pwwkew", "3"], ["dvdf", "3"]]
  },
  {
    title: "Count Unique Pairs at a Difference", category: "Hashing", difficulty: "medium",
    prompt: "Count distinct value pairs (a, b) with a < b and b - a = k. Duplicate input occurrences do not create extra pairs.",
    inputFormat: "Line 1: integers. Line 2: nonnegative difference k.", outputFormat: "One integer: the number of distinct pairs.", constraints: "k >= 0.",
    hints: ["Use a set of distinct values; for k = 0, count values with duplicates."], approach: "For positive k, count set values whose value+k is present; for zero, count duplicated set values.",
    cases: [["1 5 3 4 2\n2", "3"], ["1 1 1 2\n0", "1"], ["3 1 4 1 5\n0", "1"], ["1 2 3\n1", "2"]]
  },
  {
    title: "Isomorphic Character Maps", category: "Hashing", difficulty: "easy",
    prompt: "Two strings are isomorphic when each character in the first maps consistently to one character in the second, with no two characters mapping to the same target.",
    inputFormat: "Line 1 and line 2: strings of equal length.", outputFormat: "YES if the mapping is one-to-one and consistent; otherwise NO.", constraints: "Strings have equal length.",
    hints: ["Maintain mappings in both directions."], approach: "Check that both source-to-target and target-to-source maps remain consistent.",
    cases: [["egg\nadd", "YES"], ["foo\nbar", "NO"], ["paper\ntitle", "YES"], ["ab\naa", "NO"]]
  },
  {
    title: "Greatest Common Divisor", category: "Math", difficulty: "easy",
    prompt: "Return the greatest common divisor of two nonnegative integers.",
    inputFormat: "One line containing integers a and b.", outputFormat: "One integer: gcd(a, b).", constraints: "0 <= a,b <= 10^18; they are not both zero.",
    hints: ["Use the Euclidean remainder rule."], approach: "Repeatedly replace (a,b) with (b,a mod b) until b is zero.",
    cases: [["54 24", "6"], ["17 13", "1"], ["0 9", "9"], ["100 25", "25"]]
  },
  {
    title: "Least Common Multiple", category: "Math", difficulty: "easy",
    prompt: "Return the least positive common multiple of two positive integers.",
    inputFormat: "One line containing positive integers a and b.", outputFormat: "One integer: lcm(a, b).", constraints: "1 <= a,b <= 10^9.",
    hints: ["lcm(a,b) = a / gcd(a,b) * b."], approach: "Use the Euclidean algorithm for gcd, then compute the product without unnecessary overflow.",
    cases: [["4 6", "12"], ["7 5", "35"], ["21 6", "42"], ["9 9", "9"]]
  },
  {
    title: "Zero-Based Fibonacci", category: "Math", difficulty: "easy",
    prompt: "Return F(n), where F(0)=0, F(1)=1, and each later value is the sum of the previous two.",
    inputFormat: "One nonnegative integer n.", outputFormat: "One integer: F(n).", constraints: "0 <= n <= 45.",
    hints: ["Keep only the previous two values."], approach: "Iterate from 2 through n using two rolling variables.",
    cases: [["0", "0"], ["1", "1"], ["10", "55"], ["20", "6765"]]
  },
  {
    title: "Compute a Small Factorial", category: "Math", difficulty: "easy",
    prompt: "Compute n! as the product of all positive integers from 1 through n. Define 0! as 1.",
    inputFormat: "One nonnegative integer n.", outputFormat: "One integer: n!.", constraints: "0 <= n <= 18.",
    hints: ["Multiply every integer from 2 through n."], approach: "An iterative product computes factorial in O(n) time.",
    cases: [["0", "1"], ["1", "1"], ["5", "120"], ["10", "3628800"]]
  },
  {
    title: "Prime Number Check", category: "Math", difficulty: "easy",
    prompt: "Determine whether n is prime. Output YES or NO.",
    inputFormat: "One integer n.", outputFormat: "YES if n is prime; otherwise NO.", constraints: "0 <= n <= 10^12.",
    hints: ["Numbers below 2 are not prime.", "Only test possible divisors through the square root."], approach: "Trial division up to sqrt(n) is sufficient; skip even divisors after checking 2.",
    cases: [["2", "YES"], ["1", "NO"], ["49", "NO"], ["97", "YES"]]
  },
  {
    title: "Count Primes Through n", category: "Math", difficulty: "medium",
    prompt: "Count the prime integers in the inclusive range from 2 through n.",
    inputFormat: "One integer n.", outputFormat: "One integer: the number of primes <= n.", constraints: "0 <= n <= 100,000.",
    hints: ["For many values, the sieve of Eratosthenes is efficient."], approach: "Mark composite multiples beginning at each prime's square, then count unmarked values.",
    cases: [["10", "4"], ["1", "0"], ["2", "1"], ["20", "8"]]
  },
  {
    title: "Sum the Absolute Digits", category: "Math", difficulty: "easy",
    prompt: "Return the sum of the decimal digits of the input integer, ignoring its sign.",
    inputFormat: "One signed integer.", outputFormat: "One integer: the digit sum.", constraints: "The value may contain up to 100 digits.",
    hints: ["Convert to text or repeatedly use quotient and remainder."], approach: "Sum the digits of the absolute value.",
    cases: [["12345", "15"], ["-408", "12"], ["0", "0"], ["9", "9"]]
  },
  {
    title: "Reverse a Signed Integer", category: "Math", difficulty: "easy",
    prompt: "Reverse the decimal digits of an integer while preserving its sign. Leading zeroes in the reversed magnitude disappear.",
    inputFormat: "One signed integer.", outputFormat: "The reversed integer.", constraints: "Magnitude is at most 10^18.",
    hints: ["Reverse the absolute-value digits, then restore the sign."], approach: "Reverse the digit sequence and parse it as an integer to drop leading zeroes.",
    cases: [["1200", "21"], ["-230", "-32"], ["7", "7"], ["-901", "-109"]]
  },
  {
    title: "Power of Two", category: "Math", difficulty: "easy",
    prompt: "Check whether n is a positive power of two. Output YES or NO.",
    inputFormat: "One integer n.", outputFormat: "YES for a positive power of two; otherwise NO.", constraints: "n may be negative or zero.",
    hints: ["A power of two has one set bit in binary."], approach: "For positive n, the bit test n & (n-1) equals zero exactly for powers of two.",
    cases: [["16", "YES"], ["18", "NO"], ["1", "YES"], ["0", "NO"]]
  },
  {
    title: "Count Set Bits", category: "Bit Manipulation", difficulty: "easy",
    prompt: "Count the one-bits in the binary representation of a nonnegative integer.",
    inputFormat: "One nonnegative integer n.", outputFormat: "One integer: the set-bit count.", constraints: "0 <= n <= 10^18.",
    hints: ["Repeatedly clear the lowest set bit, or inspect the binary representation."], approach: "Brian Kernighan's method runs once per set bit.",
    cases: [["11", "3"], ["0", "0"], ["256", "1"], ["255", "8"]]
  },
  {
    title: "First Position at or Above Target", category: "Binary Search", difficulty: "easy",
    prompt: "In an ascending list, return the first index whose value is at least target. Return the list length if every value is smaller.",
    inputFormat: "Line 1: ascending integers. Line 2: target integer.", outputFormat: "One integer: the lower-bound index.", constraints: "At least one value; duplicates are allowed.",
    hints: ["Use binary search on the predicate value >= target."], approach: "Maintain a half-open search interval and narrow it until the first qualifying index remains.",
    cases: [["1 3 5 6\n5", "2"], ["1 2 2 2 4\n2", "1"], ["1 3 5\n8", "3"], ["4 7 9\n1", "0"]]
  },
  {
    title: "Locate a Target in an Ordered Row", category: "Binary Search", difficulty: "easy",
    prompt: "Find target in an ascending list. Return the first matching index, or -1 when target is absent.",
    inputFormat: "Line 1: ascending integers. Line 2: target integer.", outputFormat: "One integer: first index or -1.", constraints: "Duplicates may appear.",
    hints: ["When a match is found, continue searching left to find the first match."], approach: "Binary search while keeping the earliest matching index seen.",
    cases: [["1 3 5 7 9\n7", "3"], ["2 4 4 4 8\n4", "1"], ["1 2 3\n9", "-1"], ["5\n5", "0"]]
  },
  {
    title: "First and Last Target Index", category: "Binary Search", difficulty: "medium",
    prompt: "Return the first and last positions of target in an ascending list. If target is absent, return -1 -1.",
    inputFormat: "Line 1: ascending integers. Line 2: target integer.", outputFormat: "Two space-separated indices: first and last.", constraints: "Duplicates may appear.",
    hints: ["Run lower-bound and upper-bound searches."], approach: "Two binary searches find the first value >= target and the first value > target.",
    cases: [["5 7 7 8 8 10\n8", "3 4"], ["1 2 3\n2", "1 1"], ["1 1 1\n2", "-1 -1"], ["4 4 4 4\n4", "0 3"]]
  },
  {
    title: "Minimum in a Rotated Ordered Row", category: "Binary Search", difficulty: "medium",
    prompt: "An ascending list of distinct values was rotated at an unknown position. Return its minimum value.",
    inputFormat: "One line of rotated, ascending distinct integers.", outputFormat: "One integer: the minimum.", constraints: "At least one value; all values are distinct.",
    hints: ["Compare the middle value with the rightmost value."], approach: "Binary search the rotation point in O(log n) time.",
    cases: [["3 4 5 1 2", "1"], ["4 5 6 7 0 1 2", "0"], ["11 13 15 17", "11"], ["2 1", "1"]]
  },
  {
    title: "Integer Square Root", category: "Binary Search", difficulty: "easy",
    prompt: "Return the greatest integer r such that r*r <= n. Do not use a floating-point square-root function.",
    inputFormat: "One nonnegative integer n.", outputFormat: "One integer: floor(sqrt(n)).", constraints: "0 <= n <= 10^18.",
    hints: ["Binary search the answer range, or use integer Newton iteration."], approach: "Binary search for the largest value whose square does not exceed n.",
    cases: [["8", "2"], ["16", "4"], ["0", "0"], ["1", "1"]]
  },
  {
    title: "Peak Position in a Hill", category: "Binary Search", difficulty: "medium",
    prompt: "The list rises to one peak and then falls; neighboring values are distinct. Return a peak index.",
    inputFormat: "One line of space-separated integers forming a hill.", outputFormat: "One integer: a peak index.", constraints: "At least one value; exactly one local maximum.",
    hints: ["If the middle value is smaller than its right neighbor, the peak is to the right."], approach: "Compare adjacent values while binary searching the rising/falling boundary.",
    cases: [["1 2 3 1", "2"], ["1 2 1", "1"], ["3 2 1", "0"], ["1 2 3", "2"]]
  },
  {
    title: "Search a Rotated Ordered Row", category: "Binary Search", difficulty: "medium",
    prompt: "Search for target in a rotated ascending list of distinct values. Return its index, or -1 if absent.",
    inputFormat: "Line 1: rotated ascending integers. Line 2: target integer.", outputFormat: "One integer: target index or -1.", constraints: "All list values are distinct.",
    hints: ["At least one half around the midpoint remains sorted."], approach: "At each step identify the sorted half and decide whether target lies in it.",
    cases: [["4 5 6 7 0 1 2\n0", "4"], ["4 5 6 7 0 1 2\n3", "-1"], ["1\n1", "0"], ["6 7 1 2 3 4 5\n4", "5"]]
  },
  {
    title: "Sorted Squares", category: "Two Pointers", difficulty: "easy",
    prompt: "Square every value in an ascending list and return the squared values in ascending order.",
    inputFormat: "One line of ascending integers.", outputFormat: "Squared values, space-separated and ascending.", constraints: "At least one value.",
    hints: ["The largest square comes from one of the two ends."], approach: "Compare absolute values at both ends and fill the output from right to left.",
    cases: [["-4 -1 0 3 10", "0 1 9 16 100"], ["-7 -3 2 3 11", "4 9 9 49 121"], ["-2 0 2", "0 4 4"], ["1 2 3", "1 4 9"]]
  },
  {
    title: "Maximum Sum with No Adjacent Picks", category: "Dynamic Programming", difficulty: "medium",
    prompt: "Choose values from a row so that no two chosen positions are adjacent. Return the maximum possible sum; choosing no values is allowed.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the maximum non-adjacent sum.", constraints: "Values may be negative.",
    hints: ["At each position, compare skipping it with taking it plus the best two positions back."], approach: "Dynamic programming with two rolling states solves the problem in O(n) time and O(1) extra space.",
    cases: [["2 7 9 3 1", "12"], ["1 2 3 1", "4"], ["5", "5"], ["4 4 4", "8"]]
  },
  {
    title: "Minimum Coins for an Amount", category: "Dynamic Programming", difficulty: "medium",
    prompt: "Using unlimited coins of the listed denominations, return the fewest coins needed to make amount. Return -1 if it cannot be made.",
    inputFormat: "Line 1: positive coin denominations. Line 2: nonnegative amount.", outputFormat: "One integer: minimum number of coins or -1.", constraints: "Amount <= 10,000.",
    hints: ["For each total, try adding each denomination to a previously solved smaller total."], approach: "Bottom-up dynamic programming computes the minimum coin count for every amount up to the target.",
    cases: [["1 2 5\n11", "3"], ["2\n3", "-1"], ["1 3 4\n6", "2"], ["2 5\n0", "0"]]
  },
  {
    title: "Ways Across a Grid", category: "Dynamic Programming", difficulty: "medium",
    prompt: "Count paths from the upper-left to the lower-right of an m by n grid when each move goes one cell right or one cell down.",
    inputFormat: "One line with positive integers m and n.", outputFormat: "One integer: the number of paths.", constraints: "1 <= m,n <= 20.",
    hints: ["Each cell's path count is the sum from above and from the left."], approach: "Use a one-dimensional DP row updated from left to right.",
    cases: [["3 7", "28"], ["3 2", "3"], ["1 1", "1"], ["5 5", "70"]]
  },
  {
    title: "Longest Increasing Subsequence Length", category: "Dynamic Programming", difficulty: "medium",
    prompt: "Return the length of the longest subsequence whose values strictly increase. The chosen values do not need to be adjacent.",
    inputFormat: "One line of space-separated integers.", outputFormat: "One integer: the maximum subsequence length.", constraints: "At least one value.",
    hints: ["A quadratic DP is simple; a tails array yields O(n log n)."], approach: "Maintain the smallest possible tail for each increasing subsequence length using binary search.",
    cases: [["10 9 2 5 3 7 101 18", "4"], ["0 1 0 3 2 3", "4"], ["7 7 7", "1"], ["4 10 4 3 8 9", "3"]]
  },
  {
    title: "Row with the Highest Total", category: "Matrices", difficulty: "easy",
    prompt: "Return the zero-based row index with the largest sum. If rows tie, return the earliest row.",
    inputFormat: "Line 1: row and column counts. Next rows lines: matrix values.", outputFormat: "One integer: selected row index.", constraints: "At least one row and one column.",
    hints: ["Compute each row total and update only when it is strictly larger."], approach: "Scan each row once while retaining the first index with the largest sum.",
    cases: [["3 3\n1 2 3\n9 0 0\n2 2 2", "1"], ["2 2\n5 0\n4 1", "0"], ["3 1\n-1\n-1\n-2", "0"], ["1 2\n7 8", "0"]]
  },
  {
    title: "Square Matrix Diagonal Total", category: "Matrices", difficulty: "easy",
    prompt: "For a square matrix, add the main diagonal and the opposite diagonal. Count the center cell only once when the size is odd.",
    inputFormat: "Line 1: matrix size n. Next n lines: n integers each.", outputFormat: "One integer: the combined diagonal total.", constraints: "1 <= n <= 500.",
    hints: ["For each row i, include column i and column n-1-i."], approach: "Sum the two diagonal entries for each row, avoiding a duplicate center cell.",
    cases: [["3\n1 2 3\n4 5 6\n7 8 9", "30"], ["2\n1 2\n3 4", "10"], ["1\n9", "9"], ["3\n0 1 0\n1 2 1\n0 1 0", "4"]]
  },
  {
    title: "Transpose a Matrix", category: "Matrices", difficulty: "easy",
    prompt: "Swap rows and columns of a rectangular matrix. The value at row r, column c moves to row c, column r.",
    inputFormat: "Line 1: rows and columns. Next rows lines: matrix values.", outputFormat: "The transposed matrix, one row per line with space-separated values.", constraints: "At least one row and one column.",
    hints: ["Each original column becomes one output row."], approach: "Build output row c from input column c.",
    cases: [["2 3\n1 2 3\n4 5 6", "1 4\n2 5\n3 6"], ["1 2\n7 8", "7\n8"], ["2 2\n1 2\n3 4", "1 3\n2 4"], ["3 1\n4\n5\n6", "4 5 6"]]
  },
  {
    title: "Matrix Border Total", category: "Matrices", difficulty: "easy",
    prompt: "Add all values on the outer border of a rectangular matrix. A cell is counted once even when it belongs to two edges.",
    inputFormat: "Line 1: rows and columns. Next rows lines: matrix values.", outputFormat: "One integer: the border total.", constraints: "At least one row and one column.",
    hints: ["Include a cell when it is in the first/last row or first/last column."], approach: "Scan cells and sum those satisfying any border condition.",
    cases: [["3 3\n1 2 3\n4 5 6\n7 8 9", "40"], ["2 4\n1 1 1 1\n2 2 2 2", "12"], ["1 3\n4 5 6", "15"], ["2 1\n3\n7", "10"]]
  },
  {
    title: "Count Islands in a Map", category: "Graphs", difficulty: "medium",
    prompt: "Count groups of connected land cells in a grid. Land is 1, water is 0, and connection is only horizontal or vertical.",
    inputFormat: "Line 1: rows and columns. Next rows lines: strings of 0s and 1s.", outputFormat: "One integer: the island count.", constraints: "1 <= rows,columns <= 300.",
    hints: ["Start a flood fill whenever you find unvisited land."], approach: "Run iterative DFS/BFS from each unseen land cell and mark its component.",
    cases: [["4 5\n11000\n11000\n00100\n00011", "3"], ["1 1\n1", "1"], ["2 3\n000\n000", "0"], ["3 3\n111\n010\n111", "1"]]
  },
  {
    title: "Flood Fill a Region", category: "Graphs", difficulty: "medium",
    prompt: "Starting at a cell, replace its color and the color of every 4-directionally connected cell with the same original color.",
    inputFormat: "Line 1: rows, columns, startRow, startColumn, newColor. Next rows lines: matrix values.", outputFormat: "The updated matrix, one row per line.", constraints: "Start coordinates are valid.",
    hints: ["Remember the original color and visit each matching neighbor once."], approach: "Use BFS or DFS from the starting cell, changing only cells with the original color.",
    cases: [["3 3 1 1 2\n1 1 1\n1 1 0\n1 0 1", "2 2 2\n2 2 0\n2 0 1"], ["2 3 0 0 9\n0 0 0\n0 1 1", "9 9 9\n9 1 1"], ["1 1 0 0 5\n3", "5"], ["2 2 0 0 1\n1 1\n1 1", "1 1\n1 1"]]
  }
];

const languageStarters = {
  python: "import sys\n\ndef solve(data):\n    # Parse stdin and return your answer.\n    return \"\"\n\nif __name__ == \"__main__\":\n    print(solve(sys.stdin.read()).strip())\n",
  javascript: "const fs = require('fs');\n\nfunction solve(input) {\n  // Parse stdin and return your answer.\n  return '';\n}\n\nprocess.stdout.write(String(solve(fs.readFileSync(0, 'utf8'))).trim());\n",
  java: "import java.io.*;\n\npublic class Solution {\n  static String solve(String input) {\n    // Parse stdin and return your answer.\n    return \"\";\n  }\n  public static void main(String[] args) throws Exception {\n    String input = new String(System.in.readAllBytes());\n    System.out.print(solve(input).trim());\n  }\n}\n"
};

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const CODING_ARENA_PACK = definitions.map((spec, index) => {
  const tests = spec.cases.map(([input, expectedOutput], testIndex) => ({
    id: `arena-${String(index + 1).padStart(3, "0")}-tc-${testIndex + 1}`,
    input,
    expectedOutput,
    isPublic: testIndex < 2
  }));
  return {
    id: `arena-${String(index + 1).padStart(3, "0")}`,
    title: spec.title,
    slug: `arena-${String(index + 1).padStart(3, "0")}-${slugify(spec.title)}`,
    description: `${spec.prompt}\n\nWrite a program that reads the specified input and prints the required output.`,
    difficulty: spec.difficulty,
    category: spec.category,
    challengeType: "programming",
    supportedLanguages: JSON.stringify(["python", "javascript", "java"]),
    starterCode: JSON.stringify(languageStarters),
    htmlStarterCode: null,
    cssStarterCode: null,
    javascriptStarterCode: null,
    inputFormat: spec.inputFormat,
    outputFormat: spec.outputFormat,
    constraints: spec.constraints,
    examples: JSON.stringify(spec.cases.slice(0, 2).map(([input, output]) => ({ input, output }))),
    publicTestCases: JSON.stringify(tests.filter(test => test.isPublic)),
    privateTestCases: JSON.stringify(tests.filter(test => !test.isPublic)),
    hints: JSON.stringify(spec.hints),
    solutionExplanation: spec.approach,
    timeLimit: 3000,
    memoryLimit: 256,
    createdAt: "2026-11-18T00:00:00.000Z",
    updatedAt: "2026-11-18T00:00:00.000Z"
  };
});
