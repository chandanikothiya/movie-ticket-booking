
const redirctmovie = () => {
    window.location = "movieuser.html";
}

const displayData = async () => {
    const response = await fetch("http://localhost:3000/cinema");
    const data = await response.json();
    console.log(data);

    const x = data.find((v,i) => v.id === localStorage.getItem("cinema"));
    console.log(x);
    
    let print = "";

    if (x) {
       print = print + `
            <div class="row">
                    <div class="col-4 hero-img">
                        <img src="Images/cinema_img/${x.cinema_img}" alt="cinema">
                    </div>
                    <div class="col-6 cinema-text">
                        <h2>${x.cinema_name}</h2>
                        <a href="#">Email : ${x.cinema_email}</a>
                        <a href="#">Mobile No : ${x.cinema_mobile}</a>
                        <div class="add">
                            <p>Address </p>
                            <p id="dt"> : </p>
                            <p>${x.cinema_address}</p>
                        </div>
                        <a href="#" class="btn btn-success btn-book" onclick="redirctmovie()">Book Ticket</a>
                    </div>
            </div>
       `;
    }
    document.querySelector(".singalmovie").innerHTML = print;
}

window.onload = displayData;
