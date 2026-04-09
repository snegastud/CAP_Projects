namespace smartprocure.db;

using {smartprocure.db as db  }  from '../db/smartprocureSchema';

service procureApi{
    entity Vendors as projection on db.Vendors;
    entity VendorProfile as projection on db.VendorProfile;
    entity VendorContacts as projection on db.VendorContacts;
    entity productRequests as projection on db.PurchaseRequests;
    entity PurchaseItems as projection on db.PurchaseItems;
    entity Products as projection on db.Products;
    entity RequestProducts as projection on db.RequestProducts;
    
}

