function viewDetails(){

    var from = document.getElementById("from").value;
    var to = document.getElementById("to").value;
    var date = document.getElementById("date").value;

    if(from === "" || to === "" || date === ""){
        alert("Please fill all details");
        return;
    }

    document.getElementById("result").style.display = "block";

    var route = from + " → " + to;

    document.getElementById("route1").innerHTML = route;
    document.getElementById("route2").innerHTML = route;
    document.getElementById("route3").innerHTML = route;

    document.getElementById("date1").innerHTML = date;
    document.getElementById("date2").innerHTML = date;
    document.getElementById("date3").innerHTML = date;
}


function bookFlight(button, statusId){

    alert("✅ Flight Booked Successfully!");

    document.getElementById(statusId).innerHTML = "✅ Booked";

    button.innerHTML = "Booked";
    button.disabled = true;
}