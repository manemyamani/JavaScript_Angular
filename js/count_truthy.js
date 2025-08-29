arr=[1,2,'',5,6,NaN,undefined,8,9];
count=0;
console.log(count);
for (let i of arr){
    if(i)
        count++;
}
console.log(count);