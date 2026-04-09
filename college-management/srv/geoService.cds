
namespace geo;




/*service GeoService {
    function search(input : String) returns many Result;
}

type Result {
    type      : String;
    name      : String;
    latitude  : String;
    longitude : String;
    address   : String;
    state     : String;
    country   : String;
    pincode   : String;
}*/

service GeoService {
    function search(input : String) returns many Result;
}

type Result {
    type      : String;
    name      : String;
    latitude  : String;
    longitude : String;
    address   : String;
    state     : String;
    country   : String;
    pincode   : String;
}