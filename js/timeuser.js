const redirectSeat = (time) => {
    console.log(time);
    localStorage.setItem("time",time);

    window.location = "seatuser.html";
}


const displayData = async () => {
    console.log(localStorage.getItem("cinema"), localStorage.getItem("movie_id"));

    document.getElementById("title").innerHTML = localStorage.getItem("movie_name") + " " + "in" + " " + localStorage.getItem("cinema_name");
    document.getElementById("date").innerHTML = localStorage.getItem("date");
    // const cresponse = await fetch("http://localhost:3000/cinema");
    // const cdata = await cresponse.json();
    // console.log(cdata);

    // const c_name = 

    // document.getElementById("title").innerHTML = localStorage.getItem("movie_name") + "in" + ;

    
    const response = await fetch("http://localhost:3000/time");
    const data = await response.json();
    console.log(data);

    // const x = data.filter((v) =>
    //     v.cinema_id === localStorage.getItem("cinema") &&
    //     v.movie_id === localStorage.getItem("movie_id")
    // )
    // console.log(x);

      const x = data.find((v) =>
        v.id === localStorage.getItem("time_id")
    )
    console.log(x);

    let print = "";

       x.time.map((v) => {
            console.log(v);
            print = print + `
                 <div class="col-2">
                    <div class="time-card">
                        <a href="#" onclick="redirectSeat('${v}')">${v}</a>
                    </div>
                </div>
             `;
        })


    document.getElementById("time-data").innerHTML = print;
}

window.onload = displayData;