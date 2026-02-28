function change(btn, val) {
    let item = btn.closest(".item");
    let qty = item.querySelector(".qty");

    let number = parseInt(qty.innerText);
    number += val;
    if (number < 1) number = 1;

    qty.innerText = number;
    total();
}

function removeItem(btn) {
    btn.closest(".item").remove();
    total();
}

function total() {
    let items = document.querySelectorAll(".item");
    let sum = 0;

    items.forEach(item => {
        let price = item.getAttribute("data-price");
        let qty = item.querySelector(".qty").innerText;
        sum += price * qty;
    });

    document.getElementById("total").innerText = sum;
}

total();