const cds=require('@sap/cds');
const { CREATE } = require('@sap/cds/lib/ql/cds-ql');

/*module.exports=cds.service.impl(async function () {
    
    const {product} =this.entities;

  this.before('CREATE',product, (req)=>{
    const {quantity,price}=req.data;
    if(quantity<=0){
      req.error("value must be greather than 0 !");
    }
    if(price<=0){
        req.error("price value must be greather than 0 ! ");
    }
    
  });

  this.after('READ',product,async(data,req)=>{
    if(Array.isArray(data)){
      data.forEach(order => {
        order.total=order.quantity*order.price;
      });
    }
  });
  
  this.before('UPDATE',product, (req)=>{
    const {quantity,price}=req.data;
    if(quantity!==undefined && quantity<=0){
      req.error("quantity must be greather than 0");
      }
    if(price!==undefined && price<=0){
      req.error("price can't allow negative values ");
    }
  });
  this.before('DELETE',product,async(req)=>{
     const record = await SELECT.one.from(product).where({ ID: req.data.ID });

  if (record && record.ID === 1) {
    req.error("You cannot delete this ID");
  }
  });
    this.after('DELETE', product, (data, req) => {
     return { message: `Record with ID ${req.data.ID} deleted successfully!` }
});
});
srv.action('deleteProduct').on(async (req) => {
    const { ID } = req.data;
    if (ID === 1) {
        req.error(400, "You cannot delete this ID");
    } else {
        await DELETE.from(product).where({ ID });
        return { message: `Record with ID ${ID} deleted successfully!` };
    }
});
*/
module.exports=cds.service.impl(async function () {

  const {product} = this.entities;
// CREATE
  this.before('CREATE',product,(req)=>{
    const {quantity,price}=req.data
    if(!quantity && quantity<=0){
      req.error("quantity must be greather than above 0");
     }
 
  if(!price && price<=0){
    req.error("price must be greather than above 0");
    }
 });
  this.on('CREATE',product,async(req)=>{
    
    return await INSERT.into (product).entries(req.data) ;

    
  });
  /*this.after('READ',product,(data)=>{
    data.forEach(order => {
      order.total=order.quantity*order.price;
        });
  });*/
  this.after('CREATE',product,(data)=>{
    data.message="Order created successfully";
  });
//READ
 /*this.before('READ',product,(req)=>{
   req.query.where({product:'Printer'});
  req.query.where({quantity:{'>':5}});
 });*/

this.on('READ',product,async(req)=>{

    return await cds.run(req.query)


})

this.after('READ',product,(data)=>{
  data.forEach(order=>{
    order.total=order.quantity*order.price;
  });
});

});