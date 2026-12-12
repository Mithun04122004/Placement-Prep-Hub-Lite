// ======================================
// PROFILE FUNCTIONALITY
// ======================================

const profileName = document.getElementById("profile-name");
const profileEmail = document.getElementById("profile-email");
const profileCollege = document.getElementById("profile-college");
const profileDepartment = document.getElementById("profile-department");

const saveProfileButton = document.getElementById("save-profile-btn");

// Load saved profile

profileName.value = localStorage.getItem("profileName") || "";
profileEmail.value = localStorage.getItem("profileEmail") || "";
profileCollege.value = localStorage.getItem("profileCollege") || "";
profileDepartment.value = localStorage.getItem("profileDepartment") || "";

// Save profile

saveProfileButton.addEventListener("click", function () {

    localStorage.setItem("profileName", profileName.value);
    localStorage.setItem("profileEmail", profileEmail.value);
    localStorage.setItem("profileCollege", profileCollege.value);
    localStorage.setItem("profileDepartment", profileDepartment.value);

    alert("Profile saved successfully!");

});