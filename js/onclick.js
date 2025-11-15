// document.getElementById("btn");
// document.getElementById("message");
// document.addEventListener("click",()=>{
//  message.textContent="thank you for clicking me here";
// })
// let container = document.querySelector(".container");
// let allPosts = [];

// async function post() {
//     let x = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=20');
//     let data = await x.json();
//        allPosts = data; // save all posts
//     renderName(allPosts); // pass the array directly
// }

// function renderName(posts) {
//     container.innerHTML = "";
//     posts.forEach((user) => {
//         let person = document.createElement("div");
//         person.classList.add("person"); // fixed class
//         person.innerHTML = `
//             <h3>${user.title}</h3>
//             <p class="body"><b>Body:</b> ${user.body}</p>
//             <p class="userid"><b>Post ID:</b> ${user.id} | <b>UserID:</b> ${user.userId}</p>
//         `;
//         container.appendChild(person); // append the div
//     });
// }
// document.getElementById("btn").addEventListener("click", () => {
//     const query = document.getElementById("search").value.toLowerCase();
//     const filtered = allPosts.filter(
//         post => post.title.toLowerCase().includes(query) || post.body.toLowerCase().includes(query)
//     );
//     renderName(filtered);
// });

// post();

//setInterval
const interval=document.getElementById("any");
setInterval(() => {
    interval.textContent+="sujan maharjan"
}, 1000);