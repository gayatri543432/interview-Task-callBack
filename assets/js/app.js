const cl=console.log;

function hrCall(){
    setTimeout(()=>{
        let success=Math.random()>.5
        if(success){
            cl('The Candidate is selected for first Round !!')
            firstInterviewRound()
        }else{
            cl('The candidates profile does not match for this Role...')
        }
    },900)
}
hrCall()
function firstInterviewRound(){
    setTimeout(()=>{
        let success=Math.random()>.5
        if(success){
            cl('The candidate is selected for Second Round !!!')
            secondInterviewRound()
        }else{
            cl('The Candidate is not good in Basics...')
        }
    },700)
}

function secondInterviewRound(){
    setTimeout(()=>{
        let success=Math.random()>.5
        if(success){
            cl('The candidate is selected for final Round...')
            finalRound()
        }else{
            cl('The candidate is not good in programming')
        }
    },500)
}
function finalRound(){
    setTimeout(()=>{
        let success=Math.random()>.5
        if(success){
            cl('Congratulations you are Selected in the Company.')
        }else{
            cl('Sorry, You are not Selected.')
        }
    },300)
}   