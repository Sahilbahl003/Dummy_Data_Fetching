let tiddu = document.getElementById("piggu");
let loadButton = document.getElementById("load-btn");

async function fetchAPI()
{
    let response = await fetch("https://dummyjson.com/users");
    let data = await response.json();
    

    tiddu.innerHTML=data.users.map(user=>`
        <div class="card">
        <img src="${user.image}" class="image"/>
        <br/>
        <p><b>First Name : </b>${user.firstName}</p>
        <br/>
        <p><b>Last Name : </b>${user.lastName}</p>
        <br/>
        <p><b>Email ID : </b>${user.email}</p>
        <br/>
        <p><b>Age : </b>${user.age}</p>
        <br/>
        <p><b>Gender : </b>${user.gender}</p>
        <br/>
        <p><b>Phone No. : </b>${user.phone}</p>
        <br/>
        <p><b>Birth Date : </b>${user.birthDate}</p>
        <br/>
        </div>`).join("")
        console.log(data)
}

loadButton.addEventListener("click",function()
{
    fetchAPI();
    console.log(fetchAPI());
})