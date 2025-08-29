// function add(a,b){
//     return a+b;
// }
function add(){
    // console.log(arguments);
    total=0;
    for(let i of arguments){
        total+=i;
    }
    return total;
}
console.log(add(1,2));
console.log(add(1));
console.log(add(1,2,3,4,5));