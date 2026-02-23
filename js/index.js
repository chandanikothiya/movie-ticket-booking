
const redirectCinema = (moviename) => {
    console.log(moviename);

    localStorage.setItem("movie_name", moviename);

    window.location = "singalmovie.html";
}

const redirctMovie = (c_id) => {
    console.log(c_id);

    localStorage.setItem("cinema",c_id);

    window.location = "singalcinema.html";
}

const displayData = async () => {

    const crespons = await fetch("http://localhost:3000/cinema");
    const cdata = await crespons.json();
    console.log(cdata);

    let print = "";

    //cinema data
    cdata.map((v, i) => {
        print = print + `
        <a class="col-3" onclick="redirctMovie('${v.id}')">
            <div class="cinema-card">
            <div class="cinema-img">
                <img src="Images/cinema_img/${v.cinema_img}" alt="img">
            </div>
            <h5>${v.cinema_name}</h5>
         </div>
        </a>
        `
    });

    document.getElementById("cinema-data").innerHTML = print;

    const mrespons = await fetch("http://localhost:3000/movie");
    const mdata = await mrespons.json();
    // console.log(mdata);

    //diplay unique movie from mdata
    // const uniquemovie = mdata.reduce((acc, v) => {
    //     if (!acc.some((v1) => v1.movie_name === v.movie_name)) {
    //         acc.push(v);
    //     }
    //     return acc;
    // }
    // , []);
    // console.log(uniquemovie);


    let uMovie = [];

    //diplay unique movie from mdata
    mdata.map((v) => {
        if (!uMovie.some((v1) => v1.movie_name === v.movie_name)) {
            uMovie.push(v);
        }
    })

    console.log(uMovie);


    let print1 = "";
    //movie data
    uMovie.map((v, i) => {
        print1 = print1 + `
        <a class="col-3" onclick="redirectCinema('${v.movie_name}')">
            <div class="movie-card">
            <div class="movie-img">
                <img src="Images/movie/${v.movie_poster}" alt="img">
            </div>
            
            <h5>${v.movie_name}</h5>
         </div>
         
        </a>
        `
    });
    document.getElementById("movie-data").innerHTML = print1;

}

window.onload = displayData;


