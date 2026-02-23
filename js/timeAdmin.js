let updateid = null;

const handleselect = async () => {
    const cinema_id = document.getElementById("cinemalist").value;
    console.log(cinema_id);

    const response = await fetch("http://localhost:3000/movie");
    const data = await response.json();
    console.log(data);

    let print = `<option value="0">--Movies avalible in cinema--</option>`;

    const fdata = data.filter((v, i) => v.cinema_id === cinema_id);
    console.log(fdata);

    fdata.map((v, i) => {
        print = print + `
            <option value="${v.id}">${v.movie_name}</option>
        `;
    })

    // data.map((v,i) => {
    //     if(v.cinema_id === cinema_id){
    //         print = print + `
    //         <option value="${v.id}">${v.movie_name}</option>
    //     `;
    //     }

    // })

    document.getElementById("movielist").innerHTML = print;
}

const select = document.getElementById("cinemalist");
select.addEventListener("change", handleselect)


const handleTimeSubmit = async () => {

    const cinema_id = document.getElementById("cinemalist").value;
    const movie_id = document.getElementById("movielist").value;
    const sdate = document.getElementById("startdate").value;
    const edate = document.getElementById("enddate").value;
    const time = document.getElementsByName("time");
    // console.log(time);
    //time array(store all time as array into new array)
    let timearr = [];
    for (let i = 0; i < time.length; i++) {
        timearr.push(time[i].value);
    }
    console.log(timearr);


    let verr = false;
    // console.log(cinema_id, movie_id, sdate, edate);

    if (cinema_id === '0') {
        document.getElementById("cerr").innerHTML = "pls select cinema";
        verr = true;
    } else {
        document.getElementById("cerr").innerHTML = "";
    }

    if (movie_id === '0') {
        document.getElementById("merr").innerHTML = "pls select movie";
        verr = true;
    } else {
        document.getElementById("merr").innerHTML = "";
    }

    if (sdate === '') {
        document.getElementById("sdateerr").innerHTML = "pls select starting date";
        verr = true;
    } else {
        document.getElementById("sdateerr").innerHTML = "";
    }

    if (edate === '') {
        document.getElementById("edateerr").innerHTML = "pls select ending date";
        verr = true;
    } else {
        document.getElementById("edateerr").innerHTML = "";
    }

    if (time === '') {
        document.getElementById("timeerr").innerHTML = "pls select show time";
        verr = true;
    } else {
        document.getElementById("timeerr").innerHTML = "";
    }

    if (!verr) {
        let timeobj = {
            cinema_id: cinema_id,
            movie_id: movie_id,
            start_date: sdate,
            end_date: edate,
            time: timearr
        }

        console.log(timeobj);

        if (updateid === null) {
            try {
                const response = await fetch("http://localhost:3000/time", {
                    method: "POST",
                    body: JSON.stringify(timeobj),
                    headers: {
                        "Content-Type": "application/json"
                    }
                });

            } catch (error) {
                console.log(error);
            }
        } else {
            try {
                const response = await fetch(`http://localhost:3000/time/${updateid}`, {
                    method: "PUT",
                    body: JSON.stringify(timeobj),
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

const timeform = document.getElementById("timeform");
timeform.addEventListener("submit", handleTimeSubmit);


const handleedit = async (id) => {
    const response = await fetch(`http://localhost:3000/time/${id}`);
    const data = await response.json();
    console.log(data.time);
    console.log(data.time.length);

    document.getElementById("cinemalist").value = data.cinema_id;
    await handleselect();

    document.getElementById("movielist").value = data.movie_id;
    document.getElementById("startdate").value = data.start_date;
    document.getElementById("enddate").value = data.end_date;

    document.getElementById("all-times").innerHTML = '';
    for (let i = 0; i < data.time.length; i++) {
        handleAddBtn(data.time[i]);
    }

    updateid = data.id;
}

const handledelete = async (id) => {

    const response = await fetch(`http://localhost:3000/time/${id}`, {
        method: 'DELETE'
    });

    const data = await response.json();
    // console.log(data);

}

const displaycinema = async () => {

    let print = `<option value="0">--select cinema--</option>`;

    const response = await fetch("http://localhost:3000/cinema");
    const data = await response.json();

    data.map((v, i) => {
        print = print + `
            <option value="${v.id}">${v.cinema_name}</option>
        `
        // console.log(v.cinema_name);
    })

    document.getElementById("cinemalist").innerHTML = print;
}

const displaydata = async () => {

    const response = await fetch("http://localhost:3000/time");
    const data = await response.json();
    // console.log(data);

    const cresponse = await fetch("http://localhost:3000/cinema");
    const data1 = await cresponse.json();
    // console.log(data1);

    const mresponse = await fetch("http://localhost:3000/movie");
    const data2 = await mresponse.json();
    // console.log(data2);

    let print = `
         <table class="table">
                <thead class="table-success">
                    <tr>
                        <th>Cinema Name</th>
                        <th>Movie Name</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Show Time</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
    `;

    data.map((v, i) => {
        print = print + `
            <tr>
            `

        data1.map((v1, i1) => {
            if (v1.id === v.cinema_id) {
                print = print + `
                    <td>${v1.cinema_name}</td>
                `
            }
        })

        data2.map((v2, i2) => {
            if (v2.id === v.movie_id) {
                print = print + `
                    <td>${v2.movie_name}</td>
                `
            }
        })


        // print = print + `
        //         <td>${v.start_date}</td>
        //         <td>${v.end_date}</td>`

        //         // <td>${v.time}</td>
        //   print = print + `<td>
        //             <a href="#" class="btn btn-light" onclick="handleedit('${v.id}')"><i
        //                 class="fa-solid fa-pen-to-square edit"></i></a>
        //             <a href="#" class="btn btn-light" onclick="handledelete('${v.id}')"><i
        //                 class="fa-solid fa-trash delete"></i></a>
        //         </td>
        //     </tr>

        // `

        print = print + `
                <td>${v.start_date}</td>
                <td>${v.end_date}</td>
                <td>${v.time}</td>
                <td>
                    <a href="#" class="btn btn-light" onclick="handleedit('${v.id}')"><i
                        class="fa-solid fa-pen-to-square edit"></i></a>
                    <a href="#" class="btn btn-light" onclick="handledelete('${v.id}')"><i
                        class="fa-solid fa-trash delete"></i></a>
                </td>
            </tr>

        `
    });

    print = print + `
        </tbody>
        </table>
    `

    document.getElementById("display-data").innerHTML = print;
}

const handleAddBtn = (timedata = '') => {
    console.log(timedata)
    if (event) {
        event.preventDefault();
    }
    const alltime = document.getElementById("all-times");
    console.log(alltime.children.length);

    const tdiv = document.createElement("div");
    tdiv.setAttribute("class", "trow");

    const timeinput = document.createElement("input");
    timeinput.setAttribute("type", "time");
    timeinput.setAttribute("id", "time");
    timeinput.setAttribute("name", "time");
    timeinput.setAttribute("class", "form-control");
    timeinput.setAttribute("value", timedata);

    const btnadd = document.createElement("button");
    btnadd.setAttribute("class", "btn btn-light");
    btnadd.setAttribute("onclick", "handleAddBtn()");
    btnadd.textContent = "+";

    const spanerr = document.createElement("span");
    spanerr.setAttribute("id", "timeerr");

    tdiv.appendChild(timeinput);
    tdiv.appendChild(btnadd);

    //delte button display if alltime has chirdern more than 0
    if (alltime.children.length > 0) {
        const btnrem = document.createElement("button");
        btnrem.setAttribute("class", "btn btn-light");
        btnrem.addEventListener("click", function () {
            event.target.parentNode.remove();
        })
        btnrem.textContent = "-";
        tdiv.appendChild(btnrem);
    }

    tdiv.appendChild(spanerr);

    alltime.appendChild(tdiv);
}

window.onload = displaycinema;
window.addEventListener("load", displaydata)