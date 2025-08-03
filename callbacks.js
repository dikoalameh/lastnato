// let display function (displayPage) to do the work and display the results,
// while the result function (displayConsole) computes the results and passes the argument to the display function (displayPage)
sum(displayPage, 1, 2)
sub(displayPage, 1, 2)

function sum(callback, x, y){
    let result = x + y;
    //returns the value of result
    callback(result)
}

function sub(callback, x, y){
    let result = x * y;
    //returns the value of result
    callback(result)
}

function displayConsole(result){
    //prints the result
    console.log(result);
}

function displayPage(result){
    //get the printed result to display in browser
    document.getElementById("id").textContent = result;
}