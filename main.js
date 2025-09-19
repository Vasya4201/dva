

// Выведите в консоль номер месяца в котором вы родились
console.log(7) 

// Выведите в консоль строку: “ 'Добро '+'пожаловать '+' на курс' '+' ' Ваше имя' ”
console.log('Добро ' + 'пожаловать ' + 'на курс ' +  'Кирилл') 

// С помощью “Alert” выведите день месяц и год сегодняшний, после теста, закомментируйте код, чтобы он не мешал дальше выполнять практику
/*
let today = new Date();
let day = today.getDate(); 
let month = today.getMonth() + 1; 
let year = today.getFullYear(); 
let dateString = `${day}.${month}.${year}`;
alert(dateString);
*/

// С помощью document.getElementById запишите в данный элемент текст 'Hello World'
let element = document.getElementById("one");
element.textContent = "Hello World";


// Выведите все типы данных как было сделано на уроке в консоль 

// Пример Number
let myNumber = 42;
console.log(myNumber);

// Пример BigInt
let bigNumber = 12345678901234567890n;
console.log(bigNumber);

// Пример String
let myString = 'Привет мир!';
console.log(myString);

// пример Boolen
let isTrue = true;
console.log(isTrue); 
let isFalse = false;
console.log(isFalse); 

// Пример Null
let n = null;
console.log(n);

// Пример Undefined 
let test;
console.log(test);

// Пример Symbol
const uniqueSymbol = Symbol('Описание символа');
console.log(uniqueSymbol);

// Пример Object
let person = {
  firstName: 'Иван',
  lastName: 'Иванов',
  age: 30,
};
console.log(person);








  