let updateid = null;

const handlesubmit = async () => {
    event.preventDefault();

    const cinema_id = document.getElementById("cinemalist").value;

    const name = document.getElementById("name").value;
    const desc = document.getElementById("desc").value;
    const lang = document.getElementById("lang").value;
    const rate = document.getElementById("rate").value;
    const sformat = document.getElementById("sformat").value;
    const stime = document.getElementById("stime").value;
    const mposter = document.getElementById("mposter")?.files[0]?.name;
    const previous_poster = document.getElementById("movie-poster").src;
    const splitarr = previous_poster.split("/");
    console.log(mposter)
    // console.log(splitarr,splitarr[splitarr.length-1]);
    let formerr = false;

    if (name === '' || !isNaN(name)) {
        document.getElementById("nameerr").innerHTML = "Enter Proper name";
        formerr = true;
    } else {
        document.getElementById("nameerr").innerHTML = "";
    }

    if (desc === '') {
        document.getElementById("descserr").innerHTML = "Enter description pls";
        formerr = true;
    } else {
        document.getElementById("descserr").innerHTML = "";
    }

    if (previous_poster === undefined) {
        document.getElementById("imgerr").innerHTML = "select Image";
        formerr = true;
    } else {
        document.getElementById("imgerr").innerHTML = "";
    }

    if (!formerr) {
        const obj = {
            cinema_id: cinema_id,
            movie_name: name,
            lang: lang,
            rate: rate,
            sformat: sformat,
            stime: stime,
            description: desc,
            movie_poster: mposter ? mposter : splitarr[splitarr.length - 1]
        }

        if (updateid === null) {
            try {
                const response = await fetch("http://localhost:3000/movie", {
                    method: "POST",
                    body: JSON.stringify(obj),
                    headers: {
                        "Content-Type": "application/json"
                    }
                });
                const data = await response.json();
                console.log(data);

            } catch (error) {
                console.log(error);
            }
        } else {
            if (updateid) {
                try {
                    const response = await fetch(`http://localhost:3000/movie/${updateid}`, {
                        method: "PUT",
                        body: JSON.stringify(obj),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    });
                } catch (error) {
                    console.log(error);
                }
            }

        }

    }
}

const movieForm = document.getElementById("movieForm");
movieForm.addEventListener("submit", handlesubmit);


const displaydata = async () => {
    try {
        const response = await fetch("http://localhost:3000/movie");

        const data = await response.json();
        console.log(data);

        let print = `
             <table class="table">
                <thead class="table-success">
                    <tr>
                        <th>Cinema Name</th>
                        <th>Movie Name</th>
                        <th>Movie Poster</th>
                        <th>Description</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
        `;

        let cid = [];
        data.map((v, i) => {
            // cid = v.cinema_id;
            cid.push(v.cinema_id)
            // console.log(cid);
        })

        console.log(cid);


        //display cinema name
        const response1 = await fetch(`http://localhost:3000/cinema/`);
        const data1 = await response1.json();
        console.log(data1);
        //display cinema name end

        //display movie detail
        data.map((v, i) => {
            let word = v.description.split(' ');
            console.log(word.slice(0,50).join(" "));
            

            print = print + `
                <tr>`

            //print cinema name from cinema api (find name from cinema id store in movie api)
            const obj = data1.find((v1, li) => v1.id === v.cinema_id);
            print = print + `<td>${obj.cinema_name}</td>`

            //display movie data
            print = print + `
                    <td>${v.movie_name}</td >
                    <td><img src="Images/movie/${v.movie_poster}" width="100px" heigth="50px"></td>
                    <td>${word.slice(0,20).join(" ") + "..."}</td>
                    <td>
                        <a href="#" class="btn btn-light" onclick="editMovie('${v.id}')"><i
                            class="fa-solid fa-pen-to-square edit"></i></a>
                        <a href="#" class="btn btn-light" onclick="deleteMovie('${v.id}')"><i
                            class="fa-solid fa-trash delete"></i></a>
                    </td>
                </tr>
            `;

        });
        // console.log(print)

        print = print + `
            </tbody >
            </table >
    `;

        document.getElementById("displaym-data").innerHTML = print;


    } catch (error) {
        console.log(error);
    }
}

const editMovie = async (id) => {
    const response = await fetch(`http://localhost:3000/movie/${id}`);
    const data = await response.json();

    document.getElementById("name").value = data.movie_name;
    document.getElementById("lang").value = data.lang;
    document.getElementById("rate").value = data.rate;
    document.getElementById("sformat").value = data.sformat;
    document.getElementById("stime").value = data.stime;
    document.getElementById("desc").value = data.description;
    document.getElementById("movie-poster").src = 'Images/movie/' + data.movie_poster;
    document.getElementById("cinemalist").value = data.cinema_id;

    updateid = id;
}

const deleteMovie = async (id) => {
    const response = await fetch(`http://localhost:3000/movie/${id}`,
        {
            method: 'DELETE'
        });

    const data = await response.json();
    console.log(data);

}

const displayPoster = () => {
    const mposter = document.getElementById("mposter").files[0].name;
    document.getElementById("movie-poster").src = 'Images/movie/' + mposter;
}

const displaycinema = async () => {
    const response = await fetch("http://localhost:3000/cinema");
    const data = await response.json();

    let print = `
        <option value="0" selected>--select cinema--</option>
    `;

    data.map((v, i) => {
        print = print + `
            <option value="${v.id}">${v.cinema_name}</option>
        `
    });

    document.getElementById("cinemalist").innerHTML = print;
}

window.onload = displaydata;
// window.onload = displaycinema;
window, addEventListener("load", displaycinema)