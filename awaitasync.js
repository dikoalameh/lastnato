//to get the id tag to display the output
function myDisplayer(some) {
    document.getElementById("demo").innerHTML = some;
}

//without async which returns the promises, the string will not be displayed
async function myFunction() { return "Hello"; }

myFunction().then(
    //to display the string by calling the function (myDisplayer)
    function (value) { myDisplayer(value); }
);