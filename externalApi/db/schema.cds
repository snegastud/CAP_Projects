namespace ExternalApi.db;
// import the edmx file the namesapce same as the whic we are given in the edmx.csn file
using { API_BUSINESS_PARTNER as s4 } from '../srv/external/API_BUSINESS_PARTNER'; 

entity  A_AddressEmailAddress as projection on s4.A_AddressEmailAddress{
    AddressID,
    EmailAddress
}
