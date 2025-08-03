//function to get the id tag from the html file
function myDisplayer(pramis) {
    document.getElementById("id").innerHTML = pramis;
}

//function to determine if the code has an error
let myPromise = new Promise(function (myResolve, myReject) {
    let x = 0;

    // some code (try to change x to 5)
    //if let x = 1, the argument will be passed to else since the condition is x == 0
    if (x == 0) {
        myResolve("OK");
    } else {
        myReject("Error");
    }
});

//function to display if it's error 404 or if the codes is being displayed correctly
myPromise.then(
    function (value) { myDisplayer(value); },
    function (error) { myDisplayer(error); }
);