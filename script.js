let container = document.getElementById("container");
let myRadio = document.getElementById("myRadio");
let myRadioa = document.getElementById("myRadioa");
let myRadiob = document.getElementById("myRadiob");
let favouritePlace = document.getElementById("favouritePlace");

let submitBtn = document.getElementById("buttonEl");

submitBtn.addEventListener("submit", function() {
    event.preventDefault();

    const selectedPlace = document.querySelector('input[name="place"]:checked');

    if (selectedPlace) {
        favouritePlace.textContent = `Your favourite place is ${selectedPlace.value}`;
    } else {
        favouritePlace.textContent = "Please select a place";
    }
});