
// ==========================================
// AMANI AIRLINES JAVASCRIPT
// ==========================================


// ==========================================
// 1. BOOKING FORM VALIDATION
// ==========================================

const bookingForm = document.getElementById("booking-form");
console.log("Booking form:", bookingForm);

if (bookingForm) {
    console.log("Booking form detected successfully");

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // Collect passenger information

        const passengerName = document.getElementById("fullname").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;


        // Collect flight information

        const departureCity = document.getElementById("from").value;
        const destinationCity = document.getElementById("to").value;

        const departureDate = document.getElementById("departure").value;
        const returnDate = document.getElementById("return").value;

        const passengers = document.getElementById("passengers").value;


        // Validate personal information

        if (passengerName.trim() === "" || email.trim() === "" || phone.trim() === "") {

            alert("Please complete all personal information.");
            return;

        }


        // Validate departure and destination

        if (departureCity === destinationCity) {

            alert("Departure and destination cities cannot be the same.");
            return;

        }


        // Validate departure date

        if (departureDate === "") {

            alert("Please select your departure date.");
            return;

        }


        // Validate return date

        if (returnDate !== "" && returnDate < departureDate) {

            alert("Return date cannot be earlier than departure date.");
            return;

        }


        // Validate number of passengers

        if (Number(passengers) < 1) {

            alert("Please select at least one passenger.");
            return;

        }


        // Display success message

        alert("Your information is valid! Searching for available flights.");


        // ==========================================
        // 2. DISPLAY SAMPLE FLIGHT RESULTS
        // ==========================================

        const flightResults = document.getElementById("flight-results");

        flightResults.innerHTML = `

            <h2>Available Flights</h2>

            <div class="flight-card">

                <h3>Amani Airlines - Flight AM101</h3>

                <p>Departure: ${departureCity}</p>
                <p>Destination: ${destinationCity}</p>
                <p>Departure Time: 08:00 AM</p>
                <p>Price: KES 8,500</p>

                <button type="button" class="select-flight" data-flight="AM101">
                    Select Flight
                </button>

            </div>


            <div class="flight-card">

                <h3>Amani Airlines - Flight AM102</h3>

                <p>Departure: ${departureCity}</p>
                <p>Destination: ${destinationCity}</p>
                <p>Departure Time: 02:00 PM</p>
                <p>Price: KES 9,000</p>

                <button type="button" class="select-flight" data-flight="AM102">
                    Select Flight
                </button>

            </div>

        `;


        // ==========================================
        // 3. FLIGHT SELECTION FUNCTIONALITY
        // ==========================================

        const selectButtons = document.querySelectorAll(".select-flight");

        selectButtons.forEach(function(button) {

            button.addEventListener("click", function() {


                // Reset all flight selection buttons

                selectButtons.forEach(function(otherButton) {

                    otherButton.textContent = "Select Flight";
                    otherButton.classList.remove("flight-selected");

                });


                // Highlight the selected flight

                button.textContent = "Flight Selected ✓";
                button.classList.add("flight-selected");


                const selectedFlight = button.dataset.flight;


                // ==========================================
                // 4. BOOKING CONFIRMATION
                // ==========================================

                const confirmation = document.getElementById("booking-confirmation");

                const flightTime = selectedFlight === "AM101" ? "08:00 AM" : "02:00 PM";

                const flightPrice = selectedFlight === "AM101" ? "KES 8,500" : "KES 9,000";


                confirmation.innerHTML = `

                    <div class="confirmation-card">

                        <h2>Booking Confirmation</h2>

                        <p>Passenger: <span id="confirm-name"></span></p>
                        <p>Email: <span id="confirm-email"></span></p>
                        <p>Flight: ${selectedFlight}</p>
                        <p>Departure: <span id="confirm-departure"></span></p>
                        <p>Destination: <span id="confirm-destination"></span></p>
                        <p>Departure Date: <span id="confirm-date"></span></p>
                        <p>Departure Time: ${flightTime}</p>
                        <p>Price: ${flightPrice}</p>

                        <h3>Your flight has been selected successfully!</h3>

                        <p>This is a demonstration confirmation. No real booking has been made.</p>

                    </div>

                `;


                // Display passenger and flight details

                document.getElementById("confirm-name").textContent = passengerName;
                document.getElementById("confirm-email").textContent = email;
                document.getElementById("confirm-departure").textContent = departureCity;
                document.getElementById("confirm-destination").textContent = destinationCity;
                document.getElementById("confirm-date").textContent = departureDate;


            });

        });


    });

}
//============
// CONTACT FORM VALIDATION
//============
const contactForm = document.getElementById("contact-form");
if(contactForm){
    contactForm.addEventListener("submit", function(event){
        event.preventDefault();
        alert("Thankyou for contacting Amani Airlines! Your message has been received."  )
        contactForm.reset();
        });
    }

