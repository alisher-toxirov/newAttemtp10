//Object keys

// const user = {
//     name : 'Alisher',
//     age : 15 , 
//     city : 'Urgench'
// }


// const user_keys = Object.keys(user)
// console.log(user_keys);

// Просто ключ не свойства


//Object values
// const user_values = Object.values(user)
// console.log(user_values);

//свойства но не ключ


//Object entries

// const objec_entries = Object.entries(user)
// console.log(objec_entries);

//ключ + свойства как массив


//object from entries 

// const user_from_entries = Object.fromEntries(objec_entries)
// console.log(user_from_entries);

//Делает все наоборот по entries


//Map 

const map = new Map()
//Создание Map


//Добавление

map.set('name' , 'Alisher')
map.set('age' , 15)

// console.log(map);

//Получение через ключа

// console.log(map.get('name'));
// console.log(map.get('age'));

//Проверка на наличие ключа

// console.log(map.has('name'));//true
// console.log(map.has(15)); //false


//Удаление

// map.delete('age')
// console.log(map.has('age'));//false

//Очищение

// map.clear()

//Size

console.log(map.size); //1


console.log(map.keys());
console.log(map.values());
console.log(map.entries());


//Set - Уникальная

const set = new Set([1 , 1 , 2 , 3 , 3 , 4 , 4])
console.log(set);//1 , 2 , 3 , 4

//push

const arr = []
arr.push('Alisher')
arr.push('Alisher')
arr.push('Alisher')


const set1 = new Set()

set1.add('Alibek')
set1.add('Alibek')
set1.add('Alibek')

console.log(arr);
console.log(set1);

//Тежы самые set.add() , set.delete() , set.has() , set.clear тоже будут работать