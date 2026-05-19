const letters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const characters = [
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
];

const generateBtnEl = document.querySelector("button");
const passwordField1El = document.querySelector(".password-field-1");
const passwordField2El = document.querySelector(".password-field-2");
const numbersCheckboxEl = document.querySelector("#numbers");
const charactersCheckboxEl = document.querySelector("#characters");
const passwordLengthEl = document.querySelector("#length");

generateBtnEl.addEventListener("click", function () {
  let password1 = "";
  let password2 = "";
  let charArr = letters;
  let length = passwordLengthEl.value;
  if (numbersCheckboxEl.checked) {
    charArr = charArr.concat(numbers);
  }
  if (charactersCheckboxEl.checked) {
    charArr = charArr.concat(characters);
  }

  for (let i = 0; i < length; i++) {
    password1 += getRandomItem(charArr);
  }
  for (let i = 0; i < length; i++) {
    password2 += getRandomItem(charArr);
  }
  passwordField1El.textContent = password1;
  passwordField1El.classList.remove("hidden");
  passwordField2El.textContent = password2;
  passwordField2El.classList.remove("hidden");
});

function getRandomItem(arr) {
  const randIndex = Math.floor(Math.random() * arr.length);
  return arr[randIndex];
}
