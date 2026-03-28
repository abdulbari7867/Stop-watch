let balance = 0;

const update = () =>{
    document.getElementById('balance').innerHTML = balance
}

const draw = () =>{
    let inp = parseInt(document.getElementById('inp').value)
    if(inp > balance || inp > ''){
        let mess = document.getElementById('alert').innerHTML = 'you must have money more than 0 in your account'
        
    }else{
        balance = balance - inp
        update()

    }
    document.getElementById('inp').value = ''
}
const depo = () =>{
    let inp = parseInt(document.getElementById('inp').value)
    if(inp >= 0){
        balance = balance + inp
        update()
    }else{

    }
    document.getElementById('inp').value = ''

}

const refresh = () =>{
    document.getElementById('inp').value = ''
     document.getElementById('balance').innerHTML = ''
}