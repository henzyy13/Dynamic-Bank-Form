// const europe = ;
$("#country").on("change", function() {
    if (country.value == "LT" ||
        country.value == "IE" ||
        country.value == "FR" ||
        country.value == "GR" ||
        country.value == "DE" ||
        country.value == "FI" ||
        country.value == "GB" ||
        country.value == "PT" ||
        country.value == "SI" ||
        country.value == "MT" ||
        country.value == "AT" ||
        country.value == "LU" ||
        country.value == "CY" ||
        country.value == "SK" ||
        country.value == "Netherlands" ||
        country.value == "LV" ||
        country.value == "BE" ||
        country.value == "ES" ||
        country.value == "IT" ||
        country.value == "EE") {
            $(".europe").removeClass("hidden");

        } else {
            $(".europe").addClass("hidden");

        };
          
        if (country.value == "US") {
            $(".usa").removeClass("hidden");
        } else {
            $(".usa").addClass("hidden")
        };
    
        
        if (country.value == "GH" ||
            country.value == "UG" ||
            country.value == "TZ" ||
            country.value == "SL" ||
            country.value == "CI") {
            $(".ghana").removeClass("hidden");
        } else {
            $(".ghana").addClass("hidden");
        };
        
        if (country.value == "KE") {
            $(".kenya").removeClass("hidden");
        } else {
            $(".kenya").addClass("hidden");
        };

        if (country.value == "TZ") {
            $(".sender").removeClass("hidden");
        } else {
            $(".sender").addClass("hidden");
        };
        

        if (country.value == "ZA") {
            $(".SouthAfrica").removeClass("hidden");
        } else {
            $(".SouthAfrica").addClass("hidden");
        };


});

// const country = document.getElementById("country");

// country.addEventListener('change', function() {
//     if (country === "Lithuania" ||
//         country === "Ireland" ||
//         country === "France" ||
//         country === "Greece" ||
//         country === "Germany" ||
//         country === "Finland" ||
//         country === "United Kingdom" ||
//         country === "Portugal" ||
//         country === "Slovenia" ||
//         country === "Malta" ||
//         country === "Austria" ||
//         country === "Luxembourg" ||
//         country === "Cyprus" ||
//         country === "Slovakia" ||
//         country === "Netherlands" ||
//         country === "Latvia" ||
//         country === "Belgium" ||
//         country === "Spain" ||
//         country === "Italy" ||
//         country === "Estonia") {
//             document.querySelector("#europe").style.display = 'block';
//         } else {
//             document.querySelector("#europe").style.display = 'none';
//         }

  

//     });


    // $("#country").on('input', function () {
    //    var val = this.value;
    //     if($('#country option').filter(function(){
    //        return this.value.toUpperCase() === val.toUpperCase();        
    //    }).length) {
    //        alert(this.value);

    //     }
    // })
