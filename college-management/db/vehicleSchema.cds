/*namespace vechicle.db;

using {cuid,managed} from '@sap/cds/common';

entity Vechicle:cuid,managed{
    model:String(30);
    dealerEmail:String(30);
    status:String(30);
}
entity Vehicles {
  key  Vehicle_ID : String;
    Price      : Integer;
    Model_Name : String;
        Status         : String;
    deal       : Association to many Dealers
                     on deal.vehicle = $self;
    order      : Composition of many Orders
                     on order.vehicle = $self;
 
}
 
entity Dealers {
 key   Dealer_ID   : String;
    Dealer_Name : String;
    Location    : String;
    vehicle     : Association to Vehicles;
}
 
entity Orders {
 key   Order_ID          : String;
    Quantity          : Integer;
    Vehicle_reference : Integer;
    vehicle           : Association to Vehicles;
}*/

namespace VechicleSchema;

entity Vechicles{
    key ID:String;
    modelName:String;
    price:Decimal(15,3);
    vechicleID:String;
    state:Association to States;
    status:String default 'PENDING';
    dealers:Association to many Dealers on dealers.vechicle=$self;
    orders:Composition of many Orders on orders.vechiclesDep=$self;
}
entity Dealers{
   key dealersID:String;
    DealerName:String;
    location:String;
    vechicle:Association  to Vechicles;
}
entity Orders{
   key order_ID:String;
    quantity:String;
    vechiclesDep:Association to Vechicles;
}

entity States{
key stateID:String;
    stateName:String;
    stateCode:String;
    tax:Integer;
}





