function reverseString(text) {
  let rev = "";
  console.log(rev)
  for (let i = text.length - 1; i >= 0; i--) {
    rev += text[i];
  }
 return rev;
}
console.log(reverseString("Dhanraj"));
