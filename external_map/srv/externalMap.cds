service geolocation {
 
    type Location {
        cityName  : String;
        lat       : Double;
        long      : Double;
    }
 
    function getDistrictDetails(state:String) returns many Location;
    function getLocationDetails(userinput : String) returns many Location;
    function getStates(countryCode: String) returns many Location;
}