// ======================================
// COMPANIES PAGE FUNCTIONALITY
// ======================================

const companyName = document.getElementById("company-name");
const addCompanyButton = document.getElementById("add-company-btn");
const companyList = document.getElementById("company-list");

// Load saved companies
let companies = JSON.parse(localStorage.getItem("companiesList")) || [];

// Display companies
function displayCompanies() {

    companyList.innerHTML = "";

    companies.forEach((company, index) => {

        const li = document.createElement("li");

        li.textContent = company;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {

            companies.splice(index, 1);

            localStorage.setItem("companiesList", JSON.stringify(companies));

            localStorage.setItem("companiesCount", companies.length);

            displayCompanies();

        });

        li.appendChild(removeButton);

        companyList.appendChild(li);

    });

}

// Add company
addCompanyButton.addEventListener("click", function () {

   const name = companyName.value.trim();

if (name === "") {
    alert("Please enter a company name!");
    return;
}

if (companies.some(company => company.toLowerCase() === name.toLowerCase())) {
    alert("Company already exists!");
    return;
}

    companies.push(name);

    localStorage.setItem("companiesList", JSON.stringify(companies));

    localStorage.setItem("companiesCount", companies.length);

    companyName.value = "";

    displayCompanies();

    alert("Company added successfully!");

});
companyName.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        addCompanyButton.click();
    }

});

// Display saved companies when page opens
displayCompanies();