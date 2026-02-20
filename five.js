function analyzeText(str) {
    if(typeof str !== 'string' || str === "") {
        return 'Invalid';
    }
    let fullLength = str.length;
    let array = str.split(' ');
    let length = fullLength - (array.length - 1);
    let longestWord = array[0];
    let maxWordLength = array[0].length;
    for(let item of array) {
        if(item.length > maxWordLength) {
            maxWordLength = item.length;
            longestWord = item;
        }
    }
    let object = {
        longwords: longestWord,
        token: length
    };
    return object;
}
// let str = "I am a honest person";
// let result = analyzeText(str);
// console.log(result);