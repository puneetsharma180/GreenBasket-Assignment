function calculateTotal() {
    let qty = document.getElementById("qty").value;
    let total = qty * 100;

    document.getElementById("result").innerHTML =
    "Total Amount: ₹" + total;
}