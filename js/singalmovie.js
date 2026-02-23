
const redirctCinema = () => {
     window.location = "cinemauser.html";
}

const displayData = async () => {
    const response = await fetch("http://localhost:3000/movie");
    const data = await response.json();
    console.log(data);

    const x = data.find((v,i) => v.movie_name === localStorage.getItem("movie_name"));
    console.log(x);
    
    let print = "";

    if (x) {
        print = print + `
                 <div class="row">
                    <div class="col-3 hero-img">
                        <img src="Images/movie/${x.movie_poster}">
                    </div>
                    <div class="col-5 hero-text">
                        <h2>${x.movie_name}</h2>
                        <!-- <i class="fa-solid fa-star"></i> -->
                        <div class="rating">
                            <div class="left">
                                <i class="fa-solid fa-star"></i>
                                <h5>${x.rate}/10</h5>
                            </div>
                            <a href="#" class="btn btn-light ratebtn">Rate Now</a>
                        </div>

                        <div class="lang-format">
                            <div class="format">
                               ${x.sformat}
                            </div>
                            <div class="format">
                                ${x.lang}
                            </div>
                        </div>

                        <div class="time-duration">
                            <i class="fa-solid fa-circle"></i>
                            <p id="time">${x.stime}</p>
                        </div>

                        <a href="#" class="btn btn-success btn-book" onclick="redirctCinema()">Book Ticket</a>
                    </div>
                </div>
                <hr class="col-11">
                <div class="about">
                    <h3>About Movie</h3>
                    <p id="about-movie" class="col-11">
                        ${x.description}
                    </p>
                </div>
        `;
    }
    document.querySelector(".singaldata").innerHTML = print;
}

window.onload = displayData;