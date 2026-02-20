function gonoVote(array) {
    if(Array.isArray(array) === false) {
        return 'Invalid';
    }
    let haCount = 0;
    let naCount = 0;
    for(let item of array) {
        if(item === 'ha') {
            haCount++;
        }
        else if(item === 'na') {
            naCount++;
        }
    }
    if(haCount === naCount) {
        return 'equal';
    }
    else if(haCount > naCount) {
        return true;
    }
    else {
        return false;
    }
}
// let array = ["ha", "na", "ha", "na"];
// let result = gonoVote(array);
// console.log(result);