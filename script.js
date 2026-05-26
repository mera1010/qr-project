// Mock data for login and materials
const doctor = { email: "doctor@example.com", password: "12345" };
const materials = ["Material 1", "Material 2", "Material 3"];

// Elements
const loginPage = document.getElementById("loginPage");
const dashboardPage = document.getElementById("dashboardPage");
const materialPage = document.getElementById("materialPage");
const materialsList = document.getElementById("materialsList");
const qrContainer = document.getElementById("qrContainer");
const materialTitle = document.getElementById("materialTitle");

// Login functionality
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email === doctor.email && password === doctor.password) {
    loginPage.classList.add("d-none");
    dashboardPage.classList.remove("d-none");
    loadMaterials();
  } else {
    alert("Invalid credentials!");
  }
});

// Load materials
function loadMaterials() {
  materialsList.innerHTML = "";
  materials.forEach((material, index) => {
    const listItem = document.createElement("li");
    listItem.className = "list-group-item d-flex justify-content-between align-items-center";
    listItem.textContent = material;

    const viewButton = document.createElement("button");
    viewButton.className = "btn btn-primary btn-sm";
    viewButton.textContent = "View";
    viewButton.onclick = () => viewMaterial(material);

    listItem.appendChild(viewButton);
    materialsList.appendChild(listItem);
  });
}

// View material details
function viewMaterial(material) {
  dashboardPage.classList.add("d-none");
  materialPage.classList.remove("d-none");
  materialTitle.textContent = material;
  qrContainer.innerHTML = "";
}

// Add QR Code
document.getElementById("addQrBtn").addEventListener("click", () => {
  const qrCode = document.createElement("img");
  qrCode.src = "https://via.placeholder.com/100"; // Replace with QR generation logic
  qrCode.className = "qr-image";
  qrCode.onclick = () => viewQr(qrCode.src);

  const deleteButton = document.createElement("button");
  deleteButton.className = "btn btn-danger btn-sm";
  deleteButton.textContent = "Delete";
  deleteButton.onclick = () => qrCode.parentNode.remove();

  const qrWrapper = document.createElement("div");
  qrWrapper.className = "d-flex flex-column align-items-center";
  qrWrapper.appendChild(qrCode);
  qrWrapper.appendChild(deleteButton);

  qrContainer.appendChild(qrWrapper);
});

// View QR Code in modal
function viewQr(src) {
  const modalImg = document.getElementById("modalQrImg");
  modalImg.src = src;
  
}
