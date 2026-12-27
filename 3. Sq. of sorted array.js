function sortedSquares(arr){
    let a = [];
    let b = [];

    for (let i = 0; i < arr.length; i++ ){
        if ( arr[i] < 0){
            a.push(arr[i] * arr[i]);  //-ve
        } else{
            b.push(arr[i] * arr[i]);  //+ve
        }
    }
     
    a.reverse();

    let result = []; 
    let i = 0;
    let j = 0;

    while (i < a.length && j < b.length){
        if (a[i] < b[j]){
            result.push(a[i]);
            i++;
        } else{
            result.push(b[j]);
            j++;
        }
    }

    while ( i < a.length){
        result.push(a[i]);
        i++;
    }

    while (j < b.length){
        result.push(b[j]);
        j++;
    }

    return result;


}
let arr = [-4, -1, 0, 3, 10];
console.log(sortedSquares(arr));