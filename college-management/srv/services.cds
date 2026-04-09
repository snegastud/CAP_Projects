namespace sampleOrder.db;
using { sampleOrder.db as db } from '../db/schemas';

service OrderService {

    entity Orders as projection on db.Order;
    entity OrderItems as projection on db.OrderItem;

}