
// 1
let x ="123"
 x = Number(x)
let result = x+7
console.log(result);

//2
let y=0;
if (!y) {
console.log("Invalid");
  
}

// 3

for (let b = 1; b <=10; b++) {
  if (b %2===0) {
     continue;
  }
   console.log(b);
}


// 4 

let arr=[1, 2, 3, 4, 5];
 let num=arr.filter((e,i)=>i %2===1 )
console.log(num);

// لاحظ الفرق بين 3و4 انو في 3 هو عايز رقم زوجي نفسه ويتاجاه ام في 4 بيشوف indexبتاعو لانو رقم زوجي هتلاقي  indexبتاعو رقم فردي


// 5
let res=[1, 2, 3]
let res1=[4, 5, 6]
console.log([...res,...res1]);

//6
let day=2
switch (day) {
    case 1:
     console.log("Sunday");
         break;

         case 2:
        console.log("Monday");
         break;
   
         case 3:
      console.log("Tuesday");
         break;

        case 4:
        console.log("Wednesday");
         break;

           case 5:
     console.log("Thursday");
         break;

           case 6:
            console.log("Friday");
         break;

           case 7:
       console.log("Saturday");
         break;

}

// 7
let str=["a", "ab", "abc"]
str=str.map((ele=> ele.length))
console.log(str);

//  لاحظ جوا داله map ينفع تعملها arrow function زي دي اوfunction عاديه ب {},return

//8
function nam(x) {
    
    if (x%3===0 && x%5===0) {
        console.log("Divisible by both");
        
    }
}

nam(15)

//9

   let n= x=> x**2   //let n= x=> Math.pow(x,2) دي method ل الاس
   console.log( n(5));
   

//10

function nam() {
    const person = {name: 'John', age: 25}
    let o =`${person.name} is ${person.age} years old`;
    // return `${person.name} is ${person.age} years old`;
    return o
    //مينفعش في  return تعرف قيمه مفروض انها بتعيدها بناء علي انها موجود في الاساس
}
console.log(nam());



// 11
function a(...numbers) {

    let sum = numbers.reduce((total, num) => total + num, 0);
    return sum
}

console.log(a(1,2,3,4,5));

// search 
// reduce 
// دالخ بتقلل عناصرarry ل رقم واحد
// شكلها
//array.reduce((accumulator مجموع لحد ما وقفنا, currentValue الرقم اللي واقفين عندو) => {
    // عملية الجمع أو أي عملية تانية
//}, initialValue القيمه اللي عايزمو يبدا منها);


// طريقه عاديه 

function sum(...numbers) {
    let total =0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
        
    }
    return total
}
console.log(sum(1,2,3,4,5));

// 12

// مطلوب functionفيها promise بيرجع بعد مده اللي هيا settimeout دا ترتيب بتاعي

function k() {
    //ليه لازم كلمه new لانو promise مش داله عاديه علشان كده لازم تنادي عليها من اول وجديد
    return new Promise(
        (resolve)=>{
        setTimeout(() => {
        resolve("success");
        
       }, 3000); 
    
        }
    )
      
}
k().then(result=>{
    console.log(result);
    
})

//13

function largenum() {
    let numbers =[1, 3, 7, 2, 4]
    let max= numbers[0]
    for (let i = 1; i < numbers.length; i++) {
        if ( numbers[i]>max)  {
             max = numbers[i];   // 
        }
    }
    return max
}

console.log(largenum());

// 14

function obj() {
    let obje ={ name: "John", age: 30}
    let arry = // لازم اول حرف كابتل
    Object.keys(obje)
    return arry
}
console.log(obj());

// 15

function string() {
    let sent = "The quick brown fox"
    let word = sent.split(" ") //  لاحظ لو مفيش مسافه بين علامات تنصيص هيطبع حرف حرف لازم مسافه علشان يطبع كلمه كلمه
    return word
}
console.log(string());


////////////////////////////////////////////////////////////////////////////////
