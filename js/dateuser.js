const redirectTime = (date, id) => {
    console.log(date, id);
    localStorage.setItem("date", date);
    localStorage.setItem("time_id", id);
    window.location = "timeuser.html"
}

const displayData = async () => {
    console.log(localStorage.getItem("cinema"), localStorage.getItem("movie_name"));

    const cresponse = await fetch(`http://localhost:3000/cinema/${localStorage.getItem("cinema")}`);
    const cdata = await cresponse.json();
    console.log(cdata);

    localStorage.setItem("cinema_name",cdata.cinema_name);
    
    document.getElementById("cinemamovie").innerHTML = localStorage.getItem("movie_name") + " " + "in" + " " + cdata.cinema_name;

    const response = await fetch("http://localhost:3000/time");
    const data = await response.json();
    console.log(data);


    const mresponse = await fetch("http://localhost:3000/movie");
    const mdata = await mresponse.json();
    console.log(mdata);

    const x = mdata.find((v) =>
        v.cinema_id === localStorage.getItem("cinema") &&
        v.movie_name === localStorage.getItem("movie_name")
    )
    console.log(x);
    localStorage.setItem("movie_id", x.id);


    const x1 = data.find((v) =>
        v.cinema_id == localStorage.getItem("cinema") &&
        v.movie_id == localStorage.getItem("movie_id")
    )
    console.log(x1);

    console.log(x1.start_date, x1.end_date, x1.id);

    const start_date = new Date(x1.start_date);
    const end_date = new Date(x1.end_date);
    console.log(start_date);

    console.log(start_date.getDate(), end_date.getDate());


    const diff = Math.abs(start_date - end_date);//return millesecond
    console.log(diff);

    const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24)); //millisecond divided by one day millsecond(86400000) for converting millsecond into day
    console.log(diffDays);

    let print = "";

    for (let i = 0; i <= diffDays; i++) {
        console.log(i);

        let month = start_date.getMonth() + 1;

        const new_date = start_date.getDate() + "/" + month + "/" + start_date.getFullYear();
        console.log(new_date);

        print = print + `
        <div class="col-2">
            <a class="dates" href="#" onclick="redirectTime('${new_date}','${x1.id}')" >
                ${start_date.getDate() + "/" + month + "/" + start_date.getFullYear()}
             </a>
        </div>
        `;

        console.log(start_date.getDate());

        // if (start_date.getDate() 1) {
        //     start_date.setMonth(start_date.getMonth() + 1);
        // }

        start_date.setDate(start_date.getDate() + 1);
    }

    document.getElementById("date").innerHTML = print;

}

window.onload = displayData;