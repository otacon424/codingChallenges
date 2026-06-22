/*
Description: 
Today is the summer solstice, the longest day of the year in the Northern Hemisphere and the shortest in the Southern. 
Given a latitude, return a string representing daytime and nighttime hours.

    The latitude will be between 90 (north pole) and -90 (south pole), inclusive
    The number of daytime hours = 12 + (latitude / 90) * 12
    Round the daytime hours to the nearest even number

Return a 24-character string using "☀️" for daytime hours and "🌑" for nighttime hours, where:

    Each character represents one hour, starting at midnight (hour 0)
    Sunrise and sunset fall symmetrically around noon

For example, a latitude of 0 (the equator) has 12 hours of daylight, 
so sunrise is at 6:00 AM and sunset is at 6:00 PM. Return: "🌑🌑🌑🌑🌑🌑☀️☀️☀️☀️☀️☀️☀️☀️☀️☀️☀️☀️🌑🌑🌑🌑🌑🌑".
*/

function summerSolstice(latitude) {

    const daytimeHours = Math.round(12 + (latitude / 90) * 12);
    const nighttimeHours = 24 - daytimeHours;
    const daytimeString = "☀️".repeat(daytimeHours);
    const nighttimeString = "🌑".repeat(nighttimeHours)
    const sunrise = Math.floor((24 - daytimeHours) / 2)
    const sunset = sunrise + daytimeHours
    roundedDaytimeHours = Math.round(daytimeHours / 2) * 2;
    roundedNighttimeHours = 24 - roundedDaytimeHours;

    let result = ""
    for (let i = 0; i < 24; i++) {
        if (i < sunrise || i >= sunset) {
            result += "🌑"
        }
        else {
            result += "☀️"
        }
    }
    return result
}

function getDaytimeHours(latitude) {
    return Math.round(12 + (latitude / 90) * 12);
}   

function getNighttimeHours(latitude) {
    return 24 - getDaytimeHours(latitude);
}

function getSummerSolsticeYear(year) {
    const date = new Date(year, 5, 21);
    return date;
}

// Test cases
console.log("0: " + summerSolstice(0));     
console.log("90: " + summerSolstice(90));    
console.log("-90: " + summerSolstice(-90));
console.log("-33: " + summerSolstice(-33));
console.log("66.5: " + summerSolstice(66.5));
console.log("40: " + summerSolstice(40));
console.log("-50: " + summerSolstice(-50));
