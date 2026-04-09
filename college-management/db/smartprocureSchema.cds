namespace smartprocure.db;

using { cuid, managed } from '@sap/cds/common';

entity Vendors : cuid, managed {
    name           : String(100);
    @cds.persistence.index
    @assert.unique
    email          : String(100);
    @assert.unique
    @cds.persistence.index
    registrationNo : String(100);
    status         : String(30);

    profile : Composition of one VendorProfile
              on profile.vendor = $self;

    contacts : Composition of many VendorContacts
               on contacts.vendor = $self;

    purchaseRequests : Association to many PurchaseRequests
                       on purchaseRequests.vendor = $self;
}

entity VendorProfile : cuid {
    vendor      : Association to Vendors;
    companyType : String(50);
    address     : String(50);
    taxNumber   : String(50);
}

entity VendorContacts : cuid {
    vendor : Association to Vendors;
    name   : String(40);
    phone  : String(50);
    role   : String(60);
}

entity PurchaseRequests : cuid, managed {
    vendor         : Association to Vendors;
    description    : String(40);
    totalAmount    : Decimal(15,2);
    approvalStatus : String(50);

    items : Composition of many PurchaseItems
            on items.request = $self;

    requestProducts : Composition of many RequestProducts
                      on requestProducts.request = $self;
}

entity PurchaseItems : cuid {
    request  : Association to PurchaseRequests;
    product  : String(100);
    quantity : Integer;
    price    : Decimal(15,2);
}

entity Products : cuid, managed {
    name        : String(100);
    description : String(255);
    price       : Decimal(15,2);

    productRequests : Composition of many RequestProducts
                      on productRequests.product = $self;
}

entity RequestProducts : cuid {
    request : Association to PurchaseRequests;
    product : Association to Products;
}
