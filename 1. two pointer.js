let array = [1, 2 , 3 , 5 , 7];
let target = 6;

function twoSum(array, target){ 
    let i = 0;
    let j = array.length - 1;

    while (i < j) {
        let sum = array[i] + array[j];
        if (sum === target) 
    {
        return [i,j];
    }
    if (sum <target){
        i++;
    }
    else if ( sum >  target ){
        j--;
    }
}
    return[];
}
let result = twoSum(array, target);
console.log(result);
  