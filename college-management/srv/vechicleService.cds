/*namespace vechicle.srv;

using{vechicle.db as vech} from '../db/vehicleSchema';

service vechicleApi{
    entity Vechicle as projection on vech.Vechicle;

    action approveVechicle(vechicleId:UUID) returns String;
    action notifyDealer(vechicleId:UUID) returns String;
    //entity vehicle as projection on db.Vehicles;
    //entity dealers as projection on db.Dealers;
    //entity orders  as projection on db.Orders;
 
   // action approveVehicle(Vehicle_ID : String) ;
}*/

namespace Vechicle.srv;

using {VechicleSchema as db} from '../db/vehicleSchema';

service vechicleApi{
    entity Vechicles as projection on db.Vechicles;
    entity Dealers as projection on db.Dealers;
    entity Orders as projection on db.Orders; 
    entity States as projection on db.States;

    action approveVehicle (vechicleID: String) returns Vechicles;
    function  getTotalOrderValue(vechicleID:String) returns Vechicles;
    
}