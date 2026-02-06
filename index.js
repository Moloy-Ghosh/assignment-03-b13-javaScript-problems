function newPrice(currentPrice , discount ) {
    if(typeof currentPrice !== 'number' || typeof discount !== 'number' || discount <0 || discount > 100){
        return 'Invalid';
    }
    else{
        return (currentPrice - (currentPrice * (discount/100))).toFixed(3);
    }
}


function validOtp(otp) {
    if(typeof otp !== 'string' ){
        return 'Invalid';
    }
    else if(otp.length ===8 && otp.startsWith('ph-')){
        return true;
    }
    else {
        return false;
    }
}


function finalScore (omr) {
    if(typeof omr === 'object' && "right" in omr && "wrong" in omr && "skip" in omr && omr.right+omr.wrong+omr.skip===100){
        return  Math.round(omr.right*1-omr.wrong*0.5);
    }
    else{
        return 'Invalid';
    }
}


function gonoVote(array) {
    if(Array.isArray(array)){
        let ha=0;
        let na=0;
        for (let item of array){
            if(item==='ha'){
                ha++;
            }
            else{
                na++;
            }
        }
        if(ha>na){
            return true;
        }
        else if(na>ha){
            return false;
        }
        else {
            return 'Equal';
        }
    }
    else {
        return 'Invalid';
    }
}


function  analyzeText(str) {
         if(typeof str !== 'string'){
            return 'Invalid';
         }
         else {
            let tkn=0;
            let large=0;
            let longWord;
            let words=str.trim().split(' ');
            for (let word of words){
                let len=word.length;
                tkn+=len;
                if(len>large){
                    large=len;
                    longWord=word;
                }
            }
            return { longwords: longWord, token: tkn }
         }
}
