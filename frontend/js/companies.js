// ======================================
// COMPANIES PAGE FUNCTIONALITY
// ======================================

const companyName = document.getElementById("company-name");
const companyStatus = document.getElementById("company-status");
const addCompanyButton = document.getElementById("add-company-btn");
const companyList = document.getElementById("company-list");

const STATUS_OPTIONS = ["Applied", "Online Assessment", "Interview", "Selected", "Rejected"];

let companies = [];

function displayCompanies() {
    companyList.innerHTML = "";

    companies.forEach((company) => {
        const li = document.createElement("li");

        const label = document.createElement("span");
        label.textContent = `${company.name} `;

        const statusSelect = document.createElement("select");
        STATUS_OPTIONS.forEach((status) => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            if (status === company.status) {
                option.selected = true;
            }
            statusSelect.appendChild(option);
        });

        statusSelect.addEventListener("change", async function () {
            try {
                await apiRequest(`/companies/${company.id}/status`, {
                    method: "PATCH",
                    body: JSON.stringify({ status: statusSelect.value })
                });
                company.status = statusSelect.value;
            } catch (err) {
                alert(err.message);
                statusSelect.value = company.status;
            }
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", async function () {
            try {
                await apiRequest(`/companies/${company.id}`, { method: "DELETE" });
                await loadCompanies();
            } catch (err) {
                alert(err.message);
            }
        });

        li.appendChild(label);
        li.appendChild(statusSelect);
        li.appendChild(removeButton);
        companyList.appendChild(li);
    });
}

async function loadCompanies() {
    try {
        companies = await apiRequest("/companies");
        displayCompanies();
    } catch (err) {
        console.error("Failed to load companies:", err);
    }
}

addCompanyButton.addEventListener("click", async function () {
    const name = companyName.value.trim();
    const status = companyStatus.value || "Applied";

    if (name === "") {
        alert("Please enter a company name!");
        return;
    }

    try {
        await apiRequest("/companies", {
            method: "POST",
            body: JSON.stringify({ name, status })
        });
        companyName.value = "";
        companyStatus.value = "";
        await loadCompanies();
        alert("Company added successfully!");
    } catch (err) {
        alert(err.message);
    }
});

companyName.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addCompanyButton.click();
    }
});

loadCompanies();
