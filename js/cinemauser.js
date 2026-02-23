const redirectDate = (id) => {
    console.log(id);
    
    localStorage.setItem("cinema",id);

    window.location = "dateuser.html";
}

const displayCinema = async () => {
    const response = await fetch("http://localhost:3000/cinema");
    const data = await response.json();
    console.log(data);

    const mresponse = await fetch("http://localhost:3000/movie");
    const mdata = await mresponse.json();
    console.log(mdata);

    const x = mdata.filter((v) => {
        return v.movie_name === localStorage.getItem("movie_name");
    })
    console.log(x);

    const c_id = x.map((v) => v.cinema_id);
    console.log(c_id);
    

    const filter_cinema = data.filter((v) => {
        return c_id.includes(v.id);
    })
    console.log(filter_cinema);

    document.getElementById("moviename").innerHTML = localStorage.getItem("movie_name");

    let print = "";

    filter_cinema.map((v) => {
          print = print + `
            <a class="col-3" onclick="redirectDate('${v.id}')">
                        <div class="cinema-card">
                            <div class="cinema-img">
                                <img src="Images/cinema_img/${v.cinema_img}" alt="img">
                            </div>
                            <h5>${v.cinema_name}</h5>
                        </div>
                    </a>
        `;
    })

    // data.map((v) => {
    //     x.map((v1) => {
    //         if (v1.cinema_id === v.id) {
    //             print = print + `
    //         <div class="col-3">
    //                     <div class="cinema-card">
    //                         <div class="cinema-img">
    //                             <img src="Images/cinema_img/${v.cinema_img}" alt="img">
    //                         </div>
    //                         <h5>${v.cinema_name}</h5>
    //                     </div>
    //                 </div>
    //     `;
    //         }
    //     })
    // })

    document.getElementById("cinema_data").innerHTML = print;
}

window.onload = displayCinema;