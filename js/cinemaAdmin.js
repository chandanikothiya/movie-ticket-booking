let updateid = null;

const handleSubmit = async () => {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const mobile = document.getElementById("mobile").value;
    const address = document.getElementById("address").value;
    const cinema_img = document.getElementById("image")?.files[0]?.name;
    console.log(cinema_img)

    const previous_img = document.getElementById("dispcinema-img").src;
    console.log(previous_img);

    const arrspilt = previous_img.split("/");
    console.log(arrspilt,arrspilt[arrspilt.length - 1]);
    let validateerr = false;

    if (name === '' || !isNaN(name)) {
        document.getElementById("nameerr").innerHTML = "Enter Proper Name";
        validateerr = true;
    } else {
        document.getElementById("nameerr").innerHTML = "";
    }

    if (email === '') {
        document.getElementById("emailerr").innerHTML = "Enter Proper email";
        validateerr = true;
    } else {
        document.getElementById("emailerr").innerHTML = "";
    }

    if (mobile === '' || isNaN(mobile)) {
        document.getElementById("mobileerr").innerHTML = "Enter Proper mobileNo";
        validateerr = true;
    } else {
        document.getElementById("mobileerr").innerHTML = "";
    }

    if (address === '') {
        document.getElementById("addresserr").innerHTML = "Enter Adress";
        validateerr = true;
    } else {
        document.getElementById("addresserr").innerHTML = "";
    }

    if (!validateerr) {
        const obj = {
            cinema_name: name,
            cinema_email: email,
            cinema_mobile: mobile,
            cinema_address: address,
            //key name is cinema_img and value name also cinema_img then if write one then considr both (ES6 concept)
            cinema_img : cinema_img ? cinema_img : arrspilt[arrspilt.length - 1]
        }

        if (updateid === null) {
            try {
                const response = await fetch("http://localhost:3000/cinema", {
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
            try {
                if (updateid) {
                    const response = await fetch(`http://localhost:3000/cinema/${updateid}`,{
                        method:"PUT",
                        body:JSON.stringify(obj),
                        headers: {
                        "Content-Type": "application/json"
                    }
                    });
                    const data = await response.json();
                    console.log(data);
                    return;
                }

            } catch (error) {
                console.log(error);
            }
        }
    }
}

const cinemaForm = document.getElementById("cinemaForm");
cinemaForm.addEventListener("submit", handleSubmit);

const displaydata = async () => {
    const response = await fetch("http://localhost:3000/cinema");

    const data = await response.json();
    console.log(data);

    let print = `
         <table class="table">
                <thead class="table-success">
                    <tr>
                        <th>Cinema Name</th>
                        <th>Image</th>
                        <th>Email</th>
                        <th>Mobile No</th>
                        <th>Address</th>
                        <th>Action</th>
                    </tr>
                </thead>
    `;

    data.map((v, i) => {
        print = print + `
            <tr>
                <td>${v.cinema_name}</td>
                <td><img src='Images/cinema_img/${v.cinema_img}' width="100px" heigth="100px"></td>
                <td>${v.cinema_email}</td>
                <td>${v.cinema_mobile}</td>
                <td>${v.cinema_address}</td>
                <td>
                    <a href="#" class="btn btn-light" onclick="editdata('${v.id}')"><i
                        class="fa-solid fa-pen-to-square edit"></i></a>
                    <a href="#" class="btn btn-light" onclick="deletedata('${v.id}')"><i
                        class="fa-solid fa-trash delete"></i></a>
                </td>
            </tr>
        `;
    });

    print = print + `</table>`;

    document.getElementById("display-data").innerHTML = print;
}

const editdata = async (id) => {
    console.log(id);

    const response = await fetch(`http://localhost:3000/cinema/${id}`);
    const data = await response.json();
    console.log(data);

    document.getElementById("name").value = data.cinema_name;
    document.getElementById("email").value = data.cinema_email;
    document.getElementById("mobile").value = data.cinema_mobile;
    document.getElementById("address").value = data.cinema_address;
    document.getElementById("dispcinema-img").src = 'Images/cinema_img/' + data.cinema_img;

    // const newobj = data.find(v => v.id === id);
    // console.log(newobj);
    // document.getElementById("name").value = newobj.cinema_name;
    // document.getElementById("email").value = newobj.cinema_email;
    // document.getElementById("mobile").value = newobj.cinema_mobile;
    // document.getElementById("address").value = newobj.cinema_address;

    updateid = id;
    console.log(updateid);
}

const deletedata = async (id) => {
    try {
        const response = await fetch(`http://localhost:3000/cinema/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();
        console.log(data);

    } catch (error) {
        console.log(console.error());
    }
}

const handleDispImage = () => {
    const cinema_img = document.getElementById("image").files[0].name;
    document.getElementById("dispcinema-img").src = 'Images/cinema_img/' + cinema_img;
}

window.onload = displaydata;