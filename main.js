const API_BASE = "http://localhost:5000/api";

let complaints = [];

// ------------------------
// Admin Login
// ------------------------
async function adminLogin() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const loginMsg = document.getElementById("loginMsg");

  if (!username || !password) {
    loginMsg.innerText = "Enter username and password";
    return;
  }

  try {
    const res = await axios.post(`${API_BASE}/admin/login`, { username, password });
    if (res.data.success) {
      document.getElementById("loginContainer").style.display = "none";
      document.getElementById("dashboardContainer").style.display = "block";
      fetchAndRender(); // load complaints
    } else {
      loginMsg.innerText = res.data.message || "Invalid username or password";
    }
  } catch (err) {
    console.error(err);
    loginMsg.innerText = "Login failed, check backend";
  }
}

// ------------------------
// Fetch & Render Complaints
// ------------------------
const fetchAndRender = async () => {
  try {
    const res = await axios.get(`${API_BASE}/complaints`);
    complaints = res.data.complaints;
    renderComplaints(complaints);
  } catch (err) {
    console.error("Fetch complaints error:", err);
    alert("Failed to load complaints. Please try again later.");
  }
};

const renderComplaints = (complaints) => {
  const tableBody = document.getElementById("complaintsTableBody");
  tableBody.innerHTML = "";

  complaints.forEach(c => {
    const row = document.createElement("tr");
    row.id = `complaint-${c.id}`;
    row.innerHTML = `
      <td class="border px-2 py-1">${c.description}</td>
      <td class="border px-2 py-1">${c.category}</td>
      <td class="border px-2 py-1">${c.incident_location}</td>
      <td class="border px-2 py-1">${c.incident_date}</td>
      <td class="border px-2 py-1">${c.status || "PENDING"}</td>
      <td class="border px-2 py-1"><button onclick="editComplaint('${c.id}')" class="bg-yellow-500 text-white px-2 py-1 rounded">Edit</button></td>
    `;
    tableBody.appendChild(row);
  });
};

// ------------------------
// Edit Complaint
// ------------------------
const editComplaint = async (id) => {
  const complaint = complaints.find(c => c.id === id);
  if (!complaint) return;

  const newDescription = prompt("Update description:", complaint.description);
  if (newDescription === null) return;

  try {
    await axios.put(`${API_BASE}/complaints/${id}`, { description: newDescription });
    complaints = complaints.map(c => c.id === id ? { ...c, description: newDescription } : c);
    renderComplaints(complaints);
  } catch (err) {
    console.error(err);
    alert("Failed to update complaint");
  }
};

// ------------------------
// Check Complaint Status
// ------------------------
const checkStatus = async () => {
  const idInput = document.getElementById("statusId").value.trim();
  const statusDiv = document.getElementById("statusResult");

  if (!idInput) return alert("Enter complaint ID");

  try {
    const res = await axios.get(`${API_BASE}/complaints/${idInput}`);
    const c = res.data.complaint;

    statusDiv.innerHTML = `
      <p><b>ID:</b> ${c.id}</p>
      <p><b>Description:</b> ${c.description}</p>
      <p><b>Category:</b> ${c.category}</p>
      <p><b>Location:</b> ${c.incident_location}</p>
      <p><b>Date:</b> ${c.incident_date}</p>
      <p><b>Status:</b> ${c.status || "PENDING"}</p>
    `;
    statusDiv.classList.remove("hidden");
  } catch (err) {
    console.error(err);
    alert("Complaint not found");
    statusDiv.classList.add("hidden");
  }
};

// ------------------------
// Make functions global
// ------------------------
window.adminLogin = adminLogin;
window.editComplaint = editComplaint;
window.checkStatus = checkStatus;
