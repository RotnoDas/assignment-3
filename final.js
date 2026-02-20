function newPrice(currentPrice, discount) {
    if((typeof currentPrice !== 'number' || typeof discount !== 'number') || (discount < 0 || discount > 100)) {
        return 'Invalid';
    }
    let discountPrice = currentPrice * (discount / 100);
    let price = (currentPrice - discountPrice).toFixed(3);
    return price;
}



function validOtp(otp) {
    if(typeof otp !== 'string') {
        return 'Invalid';
    }
    let otpLength = otp.length;
    if((otpLength === 8) && otp[0] === 'p' && otp[1] === 'h' && otp[2] === '-') {
        return true;
    }
    else {
        return false;
    }
}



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

