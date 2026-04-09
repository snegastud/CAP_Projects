namespace sampleOrder.db;

entity Order{
    key ID:String;
    item: Composition of many OrderItem on item.order=$self;
}
entity OrderItem{
    key ID: String;
    product:String;
    order:Association to Order;

}