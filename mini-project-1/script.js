// const button = document.getElementById("loadBtn");
// const container = document.getElementById("userContainer");

// button.addEventListener("click", async function () {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");

//     if (!response.ok) {
//       throw new Error("Something went wrong!");
//     }
//     const users = await response.json();


//     container.innerHTML = "";

//     users.forEach(user => {
//       const div = document.createElement("div");
//       div.innerHTML = `
//         <h3>${user.name}</h3>
//         <p>Email: ${user.email}</p>
//         <p>Company: ${user.company.name}</p>
//         <hr>
//       `;
//       container.appendChild(div);
//     });

//   } catch (error) {
//     container.innerHTML = `<p style="color:red;">${error.message}</p>`;
//   }
// });


const button = document.getElementById("loadBtn");
const container = document.getElementById("userContainer");



button.addEventListener("click", async function () {
    try {
        const response =await fetch("https://jsonplaceholder.typicode.com/users");

        if(!response.ok) {
            throw new Error ("Something went wrong");
        }
        const users = await response.json();

        users.forEach(user => {
            const div = document.createElement("div");
            div.innerHTML =  `
            <h3>User: ${user.name} </h3>
            <p> Email: ${user.email} </p>
            <p> Company: ${user.company.name} </p>
            `
            container.appendChild(div);
        });
    } catch (error) {
        container.innerHTML = `<p  style="color:red;">${error.message}>  </p>`
        
    }
    
})