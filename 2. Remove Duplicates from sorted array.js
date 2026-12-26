function removeDuplicates(arr){
    let i =0;
    let j =0;

    while (j < arr.length){
        if ( arr[j] === arr[i]){
            j++;
        }
        else {
            i++;
            arr [i] = arr[j];
            j++;
        }
    }
    return i + 1;
}

let array = [ 1, 1, 1 , 2, 2, 3];
let count = removeDuplicates(array);

console.log("Unique count: ", count);
console.log("Unique elements: ", array.slice(0, count));