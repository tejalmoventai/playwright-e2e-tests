function getResult(score, passMark){
    if(score > 59 && score < passMark){
        console.log("Passed")
    }
    else if( score < 60){
        console.log('Failed')
    }
    else if( score < 0 || score > passMark){
        console.log('Invalid Number...')
    }
}
getResult(99 , 100)