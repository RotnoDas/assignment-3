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
// let valid = validOtp("ph-12345");
// console.log(valid);