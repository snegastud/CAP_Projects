namespace order.db;

entity productOrder{
    key ID:Integer;
    product:String(100);
    quantity:Integer;
    price:Decimal(10,2);


}
    