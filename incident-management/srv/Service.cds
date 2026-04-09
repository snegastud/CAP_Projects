using {sap.capire.incidents as db} from '../db/Schema';

service ProcessorService {

  entity Incidents as projection on db.Incidents {
      *,
      customer,
      urgency,
      status
  };

  entity Customers as projection on db.Customers;
  entity Addresses as projection on db.Addresses;

}

service AdminService {
  entity Customers as projection on db.Customers;
  entity Incidents as projection on db.Incidents;
}