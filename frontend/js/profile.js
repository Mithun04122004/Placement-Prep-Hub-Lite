// ======================================
// PROFILE FUNCTIONALITY
// ======================================

const profileName = document.getElementById("profile-name");
const profileEmail = document.getElementById("profile-email");
const profileCollege = document.getElementById("profile-college");
const profileDepartment = document.getElementById("profile-department");
const saveProfileButton = document.getElementById("save-profile-btn");

async function loadProfile() {
    try {
        const profile = await apiRequest("/profile");
        if (profile) {
            profileName.value = profile.fullName || "";
            profileEmail.value = profile.email || "";
            profileCollege.value = profile.college || "";
            profileDepartment.value = profile.department || "";
        }
    } catch (err) {
        console.error("Failed to load profile:", err);
    }
}

saveProfileButton.addEventListener("click", async function () {
    try {
        await apiRequest("/profile", {
            method: "PUT",
            body: JSON.stringify({
                fullName: profileName.value,
                email: profileEmail.value,
                college: profileCollege.value,
                department: profileDepartment.value
            })
        });
        alert("Profile saved successfully!");
    } catch (err) {
        alert(err.message);
    }
});

loadProfile();
