const displayBooking = async () => {
    const response = await fetch("http://localhost:3000/booking");
    const data = await response.json();
    console.log(data);

    // console.log(localStorage.getItem('user_id'));
    
    const filter_data = data.filter((v,i) => v.user_id === localStorage.getItem('user_id'));
    console.log(filter_data);

    const user = await fetch(`http://localhost:3000/user/${localStorage.getItem('user_id')}`);
    const udata = await user.json();
    console.log(udata);
    
    const cinema = await fetch("http://localhost:3000/cinema");
    const cdata = await cinema.json();
    console.log(cdata);
    
    const movie = await fetch("http://localhost:3000/movie");
    const mdata = await movie.json();
    console.log(mdata);


    document.querySelector('#username').innerHTML = "User Name : " + udata.name;

    let print = "";

    filter_data.map((v) => {

       const mf = mdata.find((v1) => v.movie_id === v1.id )
       console.log(mf);

       const cf = cdata.find((v2) => v.cinema_id === v2.id )
       console.log(cf);

       v.seat.map((v) => console.log(v+1))
       
        print = print + `
            <tr>
                <td><img src="Images/movie/${mf.movie_poster}"></td>
                <td>${cf.cinema_name}</td>
                <td>${v.date}</td>
                <td>${v.time}</td>
                <td>${v.seat.map((v) => v+1)}</td>
                <td>${v.price}</td>
                <td>${v.total_price}</td>
            </tr>
        `
    })

    document.querySelector('tbody').innerHTML = print;
}

window.onload = displayBooking;
