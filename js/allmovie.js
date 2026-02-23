
const handleRedirct = (name) => {
    console.log(name);

    localStorage.setItem("movie_name",name);

    window.location = "cinemauser.html";
}

const displayData = async () => {
    const respons = await fetch("http://localhost:3000/movie");
    const data = await respons.json();
    console.log(data);

    let uMovie = [];

    //diplay unique movie from mdata
    data.map((v) => {
        if (!uMovie.some((v1) => v1.movie_name === v.movie_name)) {
            uMovie.push(v);
        }
    })

    console.log(uMovie);

    let print = "";

    uMovie.map((v) => {
        print = print + `
            <a href="#" class="col-3" onclick="handleRedirct('${v.movie_name}')">
                <div class="movie-card">
                    <div class="movie-img">
                        <img src="Images/movie/${v.movie_poster}" alt="">
                    </div>
                    <div class="movie-data">
                        <h5>${v.movie_name}</h5>
                         <button  class="btn btn-success" onclick="handleRedirct('${v.movie_name}')">Check In Cinema</button>
                    </div>
                </div>
            </a>
        `;
    });

    document.getElementById("movie-data").innerHTML = print;
}

window.onload = displayData;