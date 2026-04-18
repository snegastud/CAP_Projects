namespace VechicleSchema;  

entity Customer{
    key customer_ID:String(100);
    customerName:String(100);
    customerEmail:String(100);
    phoneNumber:String(100);
    address:String(100);
  
    orders:Association to many Orders on orders.customer=$self; 
    
}
 
entity Vechicles{
    key ID:String;
    modelName:String;
    oldPrice:Decimal(15,3) default null;
    price:Decimal(15,3);
    vechicleID:String;
    state:Association to States; 
    status:VechiclesStatus default 'PENDING'; // literal string.
    dealers:Association to many Dealers on dealers.vechicle=$self; 
    orders:Composition of many Orders on orders.vechiclesDep=$self; 
}
entity Dealers{
   key dealersID:String;
    DealerName:String;
    location:String;
    pincode:String;
 
    vechicle:Association  to Vechicles; 
}
entity Orders{
   key order_ID:String; 
    quantity:Integer;   
    vechiclesDep:Association to Vechicles; 
    customer:Association to Customer; 
}
 
entity States{
key stateID:String;
    stateName:String;
    stateCode:String;
    tax:Integer;
    
}

entity Payment{
    key payment_ID:String;
    paymentDate:DateTime  default $now;
    amount:String;
    paymentMood:String;
    @assert.enum
    paymentStatus:Paymentstatus default 'PENDING'; // literal values
    orderItems:Association to Orders;
    


}
  
  type Paymentstatus:String enum{
    PENDING;
    SUCCESS;
    FAILED;

  }

 type VechiclesStatus:String enum{
    PENDING;
    AVAILABLE ;
    ORDERED;
    SOLD;
 }
