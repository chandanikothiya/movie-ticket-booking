const handleredirect = (id) => {
    console.log(id);

    localStorage.setItem("cinema",id);

    window.location = "movieuser.html";
    
}

const displayData = async () => {
    const respons = await fetch("http://localhost:3000/cinema");
    const data = await respons.json();
    console.log(data);

   

    let print = "";

    data.map((v) => {
        print = print + `
            <a class="col-4" onclick="handleredirect('${v.id}')">
                <div class="cinema-card">
                    <div class="cinema-img">
                        <img src="Images/cinema_img/${v.cinema_img}" alt="">
                    </div>
                    <div class="cinema-data">
                        <h5>${v.cinema_name}</h5>
                        <button  class="btn btn-success" onclick="handleredirect('${v.id}')">Check Movie</button>
                    </div>
                </div>
            </a>
        `;
    });

    document.getElementById("cinema-data").innerHTML = print;
}

window.onload = displayData;