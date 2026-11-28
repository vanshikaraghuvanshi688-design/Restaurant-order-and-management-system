
function placeOrder() {

    let name = document.getElementById("name").value;
    let food = document.getElementById("food").value;
    let quantity = Number(document.getElementById("quantity").value);

    let price;

    if (food == "Pizza") {
        price = 200;
    }
    else if (food == "Burger") {
        price = 100;
    }
    else if (food == "Pasta") {
        price = 150;
    }
    else {
        price = 80;
    }

    if (name == "" || quantity <= 0) {
        alert("Please enter your name and valid quantity.");
    }
    else {

        let total = price * quantity;

        document.getElementById("result").innerHTML =
            "Thank you " + name +
            "! Your order for " + quantity +
            " " + food +
            " is confirmed. Total Bill = Rs. " + total;
    }

}
