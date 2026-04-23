'use strict'

function buildExpression(n){
    if (
        typeof n !== "number" 
        || Number.isNaN(n) 
        || n < 0
    ) {
        return null;
    }
    if(n==1){
        return "1"
    }
    if(n<1){
        return null;
    }
    /*
    сделал єту проверку потомучто иногда бывает что число делиться на 3(допустим 21) но если будем делить на 3
    ,будет 7 и тупик.В єтом случае лучше проверять делиться ли разница между 1 и числом на 5 и отнимать на 5 дойдя до 1
    */
    if((n-1)%5==0){
        const res=buildExpression(n-5);
        if (res) return "("+res+"+5)"
    }
    if(n%3==0){
        const res=buildExpression(n/3);
        if (res) return "("+res+"*3)"
    }
    else{
        const res=buildExpression(n-5);
        if (res) return "("+res+"+5)"
    }
}

console.log(buildExpression(13));