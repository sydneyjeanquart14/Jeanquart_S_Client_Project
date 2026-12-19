function toggleNav() {
    document.getElementById("myNav").classList.toggle("show");
}


document.getElementById("property-search").addEventListener("submit", function(event) {

    event.preventDefault();

    let location = document.getElementById("location-search").value.toLowerCase();

    let price = document.getElementById("price-filter").value;

    let beds = Number(document.getElementById("bed-filter").value);

    let baths = Number(document.getElementById("bath-filter").value);

    let type = document.getElementById("type-filter").value;

    let properties = document.querySelectorAll(".property-card");

    let results = 0;

    properties.forEach(function(property) {

        let propertyPrice = Number(property.dataset.price);
        let propertyBeds = Number(property.dataset.beds);
        let propertyBaths = Number(property.dataset.baths);
        let propertyType = property.dataset.type;
        let propertyLocation = property.dataset.location.toLowerCase();

        let matchesLocation = propertyLocation.includes(location);

        let matchesPrice = true;

        if (price !== "all") {
            let maxPrice = Number(price);

            if (maxPrice === 200000) {
                matchesPrice = propertyPrice < 200000;
            }
            else if (maxPrice === 400000) {
                matchesPrice = propertyPrice >= 200000 && propertyPrice <= 400000;
            }
            else if (maxPrice === 600000) {
                matchesPrice = propertyPrice > 400000 && propertyPrice <= 600000;
            }
            else if (maxPrice === 800000) {
                matchesPrice = propertyPrice > 600000 && propertyPrice <= 800000;
            }
            else if (maxPrice === 1000000) {
                matchesPrice = propertyPrice > 800000 && propertyPrice <= 1000000;
            }
            else {
                matchesPrice = propertyPrice > 1000000;
            }
        }

        let matchesBeds = propertyBeds >= beds;
        let matchesBaths = propertyBaths >= baths;

        let matchesType = type === "all" || propertyType === type;
        if (matchesLocation && matchesPrice && matchesBeds && matchesBaths && matchesType) {

            property.style.display = "block";
            results++;
        } else {
            property.style.display = "none";

        }
    });
    document.getElementById("results-count").textContent =
        results + (results === 1 ? " property found" : " properties found");
    if (results === 0) {
        document.getElementById("no-results").style.display = "block";
    } else {
        document.getElementById("no-results").style.display = "none";
    }
});