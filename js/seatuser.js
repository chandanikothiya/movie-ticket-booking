let count = 0;
let price = "";
let seatindex = [];
let seatobj = "";
let tPrice = 0;

const displaySeats = async () => {

    document.getElementById("detail").innerHTML = localStorage.getItem("movie_name") + " " + "in" + " " + localStorage.getItem("cinema_name") + " " + "on" + " " + localStorage.getItem("date") + " " + "on" + " " + localStorage.getItem("time");
    const response = await fetch("http://localhost:3000/seat");
    const data = await response.json();
    console.log(data);

    const x = data.find((v) =>
        v.cinema_id === localStorage.getItem("cinema") &&
        v.movie_id === localStorage.getItem("movie_id") &&
        v.date === localStorage.getItem("date") &&
        v.time === localStorage.getItem("time")
    )

    console.log(x);
    seatobj = x;

    price = x.seat_price;
    document.getElementById("Price").innerHTML = price;

    let print = "";

    for (let i = 0; i < x.seat.length; i++) {
        console.log(i, x.seat[i]);

        if (x.seat[i] === 1) {
            print = print + `
                <button class="btn disable" onclick="handleSelect(this,${i})" disabled>${i + 1}</button>
            `;
        } else {
            print = print + `
                <button class="btn btn-outline-success btns" onclick="handleSelect(this,${i})">${i + 1}</button>
            `;
        }


    }

    // x.seat.map((v, i) => {
    //     print = print + `button class="btn btn-outline-success">01</button>`;
    // });

    document.getElementById("seats-data").innerHTML = print;

}

const handleSelect = (seatbtn, index) => {
    console.log(seatbtn.innerHTML, index);

    seatindex.push(index);
    // console.log(seatindex);

    seatbtn.classList.toggle("btn-success");
    if (seatbtn.classList.contains("btn-success")) {
        seatbtn.style.color = "white";

        count++;
        console.log(count, price);

        document.getElementById("seatsno").innerHTML = count;
        tPrice = count * price;
        document.getElementById("tPrice").innerHTML = tPrice;

    } else {
        seatbtn.style.color = "#198754";

        count--;
        console.log(count);

        document.getElementById("seatsno").innerHTML = count;
        tPrice = count * price;
        document.getElementById("tPrice").innerHTML = tPrice;
    }

    if (count > 0) {
        document.getElementById("btn-book").style = "display:block";
    }

}

const handleBooking = async () => {


    console.log(JSON.parse(localStorage.getItem("login")));

    if (JSON.parse(localStorage.getItem("login")) !== true) {
        document.getElementById("sign-form").style = "display:block";
        document.getElementById("main").style = "filter:blur(1px);";
    } else {
        for (let i = 0; i < seatindex.length; i++) {
            console.log(seatindex[i]);

            for (let j = 0; j < seatobj.seat.length; j++) {
                if (j === seatindex[i]) {
                    seatobj.seat[seatindex[i]] = 1;
                    // console.log(x.seat[seatindex[i]]);
                }
            }
        }

        const response1 = await fetch(`http://localhost:3000/seat/${seatobj.id}`, {
            method: "PUT",
            body: JSON.stringify(seatobj),
            headers: {
                "Content-Type": "application/json"
            }
        });
        const data1 = await response1.json();
        console.log(data1);

        const bookobj = {
            user_id: localStorage.getItem("user_id"),
            cinema_id: localStorage.getItem("cinema"),
            movie_id: localStorage.getItem("movie_id"),
            date: localStorage.getItem("date"),
            time: localStorage.getItem("time"),
            seat: seatindex,
            price:price,
            total_price:tPrice
        }

        const response = await fetch("http://localhost:3000/booking", {
            method: "POST",
            body: JSON.stringify(bookobj),
            headers: {
                "Content-Type": "application/json"
            }
        })
        const data = await response.json();
        console.log(data);

        
        alert("Congratulations Your Seat Is Book!")
    }
}

window.onload = displaySeats;