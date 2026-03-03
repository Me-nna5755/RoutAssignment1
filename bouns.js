

function createcounter(init) {
    let currentcount=init
  
    return {
           increment: function() {
            currentcount++
            return currentcount
           },

        decrement: function() {
            currentcount--
            return currentcount
           }
           ,
           reset: function() {
            currentcount= init
            return currentcount
           }
           
    }

}
const counter = createcounter (5);
console.log(counter.increment()); 
 console.log(counter.reset())
console.log(counter.decrement()); 

