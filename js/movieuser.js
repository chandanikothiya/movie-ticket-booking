const redirectDate = (name) => {
    console.log(name);

    localStorage.setItem("movie_name", name);
    window.location = "dateuser.html";
}

const displayData = async () => {

    const cresponse = await fetch(`http://localhost:3000/cinema/${localStorage.getItem("cinema")}`);
    const cdata = await cresponse.json();
    console.log(cdata);


    document.getElementById("cinema").innerHTML = "cinema name : " + cdata.cinema_name;

    const response = await fetch("http://localhost:3000/movie");
    const data = await response.json();
    console.log(data);

    const x = data.filter((v) => v.cinema_id === localStorage.getItem("cinema"));
    console.log(x);

    let print = "";

    x.map((v, i) => {
        print = print + `
        <a class="col-3" onclick="redirectDate('${v.movie_name}')">
            <div class="movie-card">
            <div class="movie-img">
                <img src="Images/movie/${v.movie_poster}" alt="img">
            </div>
            
            <h5>${v.movie_name}</h5>
         </div>
         
        </a>
        `
    });

    document.getElementById("movie_data").innerHTML = print;

}

window.onload = displayData;