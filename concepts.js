// Same question and options in both versions: only the explanation text differs.
window.CONCEPTS = [
  {
    title: "Recursion",
    english: "Recursion is when a function solves a problem by calling itself on a smaller version of the same problem. Every recursive function needs a base case, a simple input where it stops and returns an answer directly. Without a base case the function keeps calling itself until the program crashes with a stack overflow.",
    hinglish: "Recursion matlab ek function apne aap ko hi call karta hai, lekin problem ka chhota version dekar. Har recursive function mein ek base case hona zaroori hai, yaani wo simple input jahan function ruk jaata hai aur seedha answer de deta hai. Base case nahi hoga to function khud ko bulata hi rahega aur program stack overflow se crash ho jaayega.",
    question: "What happens if a recursive function has no base case?",
    options: ["It runs once and stops", "It keeps calling itself until a stack overflow", "It returns 0", "It becomes a loop that always ends"],
    answer: 1
  },
  {
    title: "Hash table",
    english: "A hash table stores key-value pairs. A hash function turns the key into a number, and that number decides which slot holds the value. Because we jump straight to the slot, looking up a key takes about constant time, O(1), on average, no matter how many items are stored.",
    hinglish: "Hash table mein key-value pairs store hote hain. Hash function key ko ek number mein badal deta hai, aur wahi number batata hai ki value kaunse slot mein rakhi hai. Hum seedha usi slot pe pahunch jaate hain, isliye lookup average mein constant time, O(1), mein hota hai, chahe kitne bhi items store ho.",
    question: "What is the average time to look up a key in a hash table?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n squared)"],
    answer: 2
  },
  {
    title: "Binary search",
    english: "Binary search finds an item in a sorted list. It checks the middle element. If the target is smaller, it throws away the right half; if larger, the left half. It repeats on the remaining half. Each step halves the search space, so a list of 1,000,000 items needs only about 20 steps.",
    hinglish: "Binary search sorted list mein item dhoondhne ka tareeka hai. Pehle beech ka element dekhte hain. Target chhota ho to right half hata dete hain, bada ho to left half. Phir bache hue half pe wahi dohrate hain. Har step mein search space aadha ho jaata hai, isliye 10 lakh items mein bhi sirf lagbhag 20 steps lagte hain.",
    question: "What must be true about the list before using binary search?",
    options: ["It must be sorted", "It must have an even length", "It must contain only numbers", "It must have no duplicates"],
    answer: 0
  }
];
