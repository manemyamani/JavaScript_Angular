function prime(num){
    for(let i=2;i<=num;i++)
    { let flag=1;
        for(let j=2;j<i;j++)
        {
            if(i%j===0){
                flag=0;
                break;
            }
        }
        if(flag)
            console.log(i);


    }
}

prime(10);