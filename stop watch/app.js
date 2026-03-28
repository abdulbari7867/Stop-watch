var minutes = 0;
var second = 0;
var milliseconds = 0;
var getmin = document.getElementById('min')
var getsec = document.getElementById('sec')
var getmili = document.getElementById('msec')
var interval;


function start(){
    interval = setInterval(function(){

    milliseconds++;
    getmili.innerHTML = milliseconds

    if(milliseconds >=100){
        second++
        getsec.innerHTML = second
        milliseconds = 0
    }
    else if(second >=60){
        minutes++;
        getmin.innerHTML = minutes
        second = 0
    }
},10)
document.getElementById('sts').disabled = true
}

function stop(){
    clearInterval(interval)
document.getElementById('sts').disabled = false
}

function reset(){
    minutes =0;
    milliseconds =0;
    second =0;
    getmin.innerHTML = minutes
    getsec.innerHTML = second
    getmili.innerHTML = milliseconds
}