namespace ExternalApiSrv.db;
// import the edmx file the namesapce same as the whic we are given in the edmx.csn file
using { API_BUSINESS_PARTNER as s4 } from '../srv/external/API_BUSINESS_PARTNER'; 
using{ExternalApi.db as db} from '../db/schema';
using{externaldb as db1} from '../db/schemaExternal';

service ExternalService{
entity details as projection on db1.details;
entity  A_AddressEmailAddress as projection on s4.A_AddressEmailAddress;
entity  A_AddressEmail as projection on db.A_AddressEmailAddress;
entity CustomBP as projection on db1.CustomBP;
  
    @cds.persistence.table
    entity A_BusinessPartner as projection on s4.A_BusinessPartner{
     key BusinessPartner,
     BusinessPartnerFullName,
     BusinessPartnerName,

    };
}
