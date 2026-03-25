let users = [];
let filteredUsers = [];

// Fetch users
fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())
  .then(data => {
    users = data;
    filteredUsers = data;
    displayUsers(filteredUsers);
  });

// Display users
function displayUsers(data) {
  const table = document.getElementById("userTable");
  table.innerHTML = "";

  data.forEach(user => {
    table.innerHTML += `
      <tr onclick="showDetails(${user.id})">
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.phone}</td>
        <td>${user.company.name}</td>
      </tr>
    `;
  });
}

// Search
document.getElementById("search").addEventListener("keyup", function () {
  let value = this.value.toLowerCase();

  filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(value) ||
    user.email.toLowerCase().includes(value)
  );

  displayUsers(filteredUsers);
});

// Sort
function sortUsers(order) {
  filteredUsers.sort((a, b) => {
    return order === "asc"
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name);
  });

  displayUsers(filteredUsers);
}

// Show details
function showDetails(id) {
  const user = users.find(u => u.id === id);

  document.getElementById("userDetail").innerHTML = `
    <h3>User Details</h3>
    <p><b>Name:</b> ${user.name}</p>
    <p><b>Email:</b> ${user.email}</p>
    <p><b>Phone:</b> ${user.phone}</p>
    <p><b>Website:</b> ${user.website}</p>
    <p><b>Company:</b> ${user.company.name}</p>
    <p><b>City:</b> ${user.address.city}</p>
  `;
}