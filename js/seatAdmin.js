let updateid = null;
let timeobj = null;

const handleSubmit = async () => {

    event.preventDefault();

    const cinemaid = document.getElementById("cinemalist").value;
    const movieid = document.getElementById("movielist").value;
    const date = document.getElementById("datelist").value;
    const timeid = document.getElementById("timelist").value;
    const seatno = document.getElementById("seatno").value;
    const seatprice = document.getElementById("seatprice").value;

    console.log(cinemaid, movieid, timeid, seatno, seatprice);
    let verr = false;

    let seatarr = [];
    //seta arry with element fill 0
    for (let i = 0; i < seatno; i++) {
        seatarr[i] = 0;
    }

    if (cinemaid == 0) {
        document.getElementById("cerr").innerHTML = "select cinema";
        verr = true;
    } else {
        document.getElementById("cerr").innerHTML = "";
    }

    if (movieid == 0) {
        document.getElementById("merr").innerHTML = "select movie";
        verr = true;
    } else {
        document.getElementById("merr").innerHTML = "";
    }

    if (date == 0) {
        document.getElementById("derr").innerHTML = "select time";
        verr = true;
    } else {
        document.getElementById("derr").innerHTML = "";
    }

    if (timeid == 0) {
        document.getElementById("terr").innerHTML = "select time";
        verr = true;
    } else {
        document.getElementById("terr").innerHTML = "";
    }

    if (seatno === '' || isNaN(seatno)) {
        document.getElementById("seaterr").innerHTML = "add validate seat";
        verr = true;
    } else {
        document.getElementById("seaterr").innerHTML = "";
    }

    if (seatprice === '' || isNaN(seatprice)) {
        document.getElementById("perr").innerHTML = "add validate price";
        verr = true;
    } else {
        document.getElementById("perr").innerHTML = "";
    }

    if (!verr) {
        let seatobj = {
            cinema_id: cinemaid,
            movie_id: movieid,
            date: date,
            time: timeid,
            seat: seatarr,
            seat_price: seatprice
        }

        if (updateid === null) {
            try {
                const response = await fetch("http://localhost:3000/seat", {
                    method: "POST",
                    body: JSON.stringify(seatobj),
                    headers: {
                        "Content-Type": "application/json"
                    }
                });
            } catch (error) {
                console.log(error);
            }
        } else {
            try {
                const response = await fetch(`http://localhost:3000/seat/${updateid}`, {
                    method: "PUT",
                    body: JSON.stringify(seatobj),
                    headers: {
                        "Content-Type": "application/json"
                    }
                })
            } catch (error) {
                console.log(error);
            }
        }

    }

}

const seatform = document.getElementById("seatform");
seatform.addEventListener("submit", handleSubmit)

const handleCinemaList = async () => {

    let print = `<option value="0">--select cinema--</option>`;

    const response = await fetch("http://localhost:3000/cinema");
    const data = await response.json();
    console.log(data);

    data.map((v, i) => {
        // console.log(v.cinema_name);

        print = print + `<option value="${v.id}">${v.cinema_name}</option>`
    })

    document.getElementById("cinemalist").innerHTML = print;
}

const handleMovieList = async () => {

    const cinemaid = document.getElementById("cinemalist").value;
    console.log(cinemaid);

    let print = `<option value="0">--select movie--</option>`;

    const response = await fetch("http://localhost:3000/movie");
    const data = await response.json();
    console.log(data);

    data.map((v, i) => {
        if (v.cinema_id === cinemaid) {
            print = print + `<option value="${v.id}">${v.movie_name}</option>`
        }
    })

    document.getElementById("movielist").innerHTML = print;
}

const cinemaChange = document.getElementById("cinemalist");
cinemaChange.addEventListener("change", handleMovieList);

const handleTimeList = async () => {

    let print = `<option value="0">--select Time--</option>`;

    console.log(timeobj.time);

    timeobj.time.map((v) => {
        print = print + `<option value="${v}">${v}</option>`;
    })


    document.getElementById("timelist").innerHTML = print;

}

const dateChange = document.getElementById("datelist");
dateChange.addEventListener("change", handleTimeList);

const handledateList = async () => {
    const movieid = document.getElementById("movielist").value;
    console.log(movieid);

    const cid = document.getElementById("cinemalist").value
    console.log(cid);

    const response = await fetch("http://localhost:3000/time");
    const data = await response.json();
    console.log(data);

    const x = data.find((v) =>
        v.cinema_id === cid &&
        v.movie_id === movieid
    );
    console.log(x);
    timeobj = x;

    const start_date = new Date(x.start_date);
    const end_date = new Date(x.end_date);

    console.log(start_date);

    const diff = Math.abs(start_date - end_date);//return millesecond
    console.log(diff);

    const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24)); //millisecond divided by one day millsecond(86400000) for converting millsecond into day
    console.log(diffDays);

    let print = `<option value="0">--select Date--</option>`;

    for (let i = 0; i <= diffDays; i++) {

        let month = start_date.getMonth() + 1;
        console.log(month);
        

        print = print + `<option value="${start_date.getDate() + "/" + month + "/" + start_date.getFullYear()}">${start_date.getDate() + "/" + month + "/" + start_date.getFullYear()}</option>`;
        
        start_date.setDate(start_date.getDate() + 1);
    }

    document.getElementById("datelist").innerHTML = print;
}

const movieChange = document.getElementById("movielist");
movieChange.addEventListener("change", handledateList);

const displaydata = async () => {
    const sresponse = await fetch("http://localhost:3000/seat");
    const data = await sresponse.json();
    console.log(data);

    const cresponse = await fetch("http://localhost:3000/cinema");
    const data1 = await cresponse.json();
    console.log(data1);

    const mresponse = await fetch("http://localhost:3000/movie");
    const data2 = await mresponse.json();

    let print = `
         <table class="table">
                <thead class="table-success">
                    <tr>
                        <th>Cinema Name</th>
                        <th>Movie Name</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Seats</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
    `;

    data.map((v, i) => {
        print = print + `
            <tr>
            `

        data1.map((v1, i1) => {
            if (v.cinema_id === v1.id) {
                print = print + `
                    <td>${v1.cinema_name}</td>
                `
            }
        });

        data2.map((v2, i2) => {
            if (v.movie_id === v2.id) {
                print = print + `
                    <td>${v2.movie_name}</td>
                `
            }
        });

        print = print + `
        <td>${v.date}</td>
         <td>${v.time}</td>
             <td>${v.seat.length}</td>
                <td>${v.seat_price}</td>
               <td>
                    <a href="#" class="btn btn-light" onclick="handleedit('${v.id}')"><i
                        class="fa-solid fa-pen-to-square edit"></i></a>
                    <a href="#" class="btn btn-light" onclick="handledelete('${v.id}')"><i
                        class="fa-solid fa-trash delete"></i></a>
                </td>
             </tr>
        `
    });

    print = print + `
        </tbody>
        </table>
    `

    document.getElementById("display-data").innerHTML = print;
}

const handledelete = async (id) => {
    const response = await fetch(`http://localhost:3000/seat/${id}`, {
        method: 'DELETE'
    });
}

const handleedit = async (id) => {
    const response = await fetch(`http://localhost:3000/seat/${id}`);
    const data = await response.json();
    console.log(data);

    const response1 = await fetch(`http://localhost:3000/movie/${data.movie_id}`);
    const data1 = await response1.json();
    console.log(data1);

    document.getElementById("cinemalist").value = data.cinema_id;
    await handleMovieList();
    document.getElementById("movielist").value = data1.id;
    await handledateList();
    document.getElementById("datelist").value = data.date;
    await handleTimeList();
    document.getElementById("timelist").value = data.time;
    document.getElementById("seatno").value = data.seat.length;
    document.getElementById("seatprice").value = data.seat_price;

    updateid = data.id;
}

window.onload = handleCinemaList;
window.addEventListener("load", displaydata)