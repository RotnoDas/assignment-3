function finalScore(omr) {
    if((typeof omr !== 'object') || (Array.isArray(omr) === true)) {
        return 'Invalid';
    }
    if(typeof omr === 'object') {
        let totalMarks = omr.right + omr.wrong + omr.skip;
        if(totalMarks !== 100) {
            return 'Invalid';
        }
        else {
            let gotMarks = Math.round((omr.right) - (omr.wrong * 0.5) + (omr.skip * 0));
            return gotMarks;
        }
    }
}
// let omr = {
//     right: 67,
//     wrong: 23,
//     skip: 10
// };
// let score = finalScore(omr);
// console.log(score);