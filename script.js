function fetchData() {
    let vehicleNumber = document.getElementById("vehicleNumber").value.trim();
    let verificationId = document.getElementById("verificationId").value;

    if (!vehicleNumber) {
        alert("Please enter a vehicle number.");
        return;
    }

    let requestData = {
        verification_id: verificationId,
        vehicle_number: vehicleNumber,
        environment: "opsstaging"
    };

    fetch("https://extvalid.mohamcapital.in/external/validation/verifyvechile", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(requestData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        if (Object.keys(data).length === 0) {
            displayError("No data found for this vehicle number.");
        } else {
            displayData(data);
        }
    })
    .catch(error => {
        console.error("Error:", error);
        displayError("An error occurred while fetching data. Please try again.");
    });
}

function displayData(data) {
    const tableBody = document.querySelector("#dataTable tbody");
    tableBody.innerHTML = ""; // Clear previous results

    Object.entries(data).forEach(([key, value]) => {
        let row = `<tr>
            <td>${key}</td>
            <td>${value}</td>
        </tr>`;
        tableBody.innerHTML += row;
    });
}

function displayError(message) {
    const tableBody = document.querySelector("#dataTable tbody");
    tableBody.innerHTML = `<tr><td colspan="2" class="error">${message}</td></tr>`;
}
