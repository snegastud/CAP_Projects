namespace order.db;
using {order.db as db} from '../db/orderSchema';

service orderServiceApi{
    entity  product as projection on db.productOrder;
}