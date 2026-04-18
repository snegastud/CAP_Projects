namespace vechService.srv;

using {VechicleSchema as db} from '../db/vechSchema';

service vechicleApi {

    entity customer as projection on db.Customer;

    entity vechicle as projection on db.Vechicles;

    entity dealers as projection on db.Dealers;

    entity orders as projection on db.Orders;

    entity states as projection on db.States;

    entity payment as projection on db.Payment;
    // where condition  
      
   /* entity AvailableVehicles as select from vechicle {
   
    modelName,
    price
   
    } where  status = 'AVAILABLE';*/

// joins

/*entity vechicleView as select from vechicle

left join dealers on dealers.vechicle.ID=vechicle.ID

left join states on states.stateID=vechicle.state.stateID{

    vechicle.ID,
    vechicle.modelName,
    dealers.DealerName,
    state.stateName
   
    
};
// count 

entity orderView as select from orders{
    count(orders.order_ID) as totalorders
};

entity maxPrice as select from vechicle{
    max(vechicle.price) as maxPrice
}*/

}