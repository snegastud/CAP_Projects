const { date } = require('@cap-js/hana/lib/cql-functions');
const cds=require('@sap/cds');
const { UPDATE, orders } = require('@sap/cds/lib/ql/cds-ql');

module.exports=cds.service.impl(function(){
  let {Vechicles,Dealers,Orders,States} =this.entities;
  this.before('CREATE',Vechicles,async(req)=>{

    const {   ID,vechicleID,modelName,price,state_stateID}=req.data;
    //const exist=await SELECT.one.from(Vechicles).where({vechicleID});
    if(!ID){
      req.error(409,"vechicleID is required.");

    }
    
    if(!modelName) req.error(400,"modelName is required");
    if(!price) req.error(400,"Price value is required");
    if(!state_stateID) req.error(400,"stateId is required");
    const stateValue=await SELECT.one.from(States).where({stateID:state_stateID});
    if(!stateValue) req.error(400,"Invalid stateID code");
    req.data.vechicleID=stateValue.stateCode+vechicleID;
   
    
    
  });
  this.before('CREATE', Dealers, async (req) => {
  const { dealersID, DealerName, location, vechicle_ID } = req.data;
  if (!dealersID || !DealerName || !location || !vechicle_ID) {
    req.error(400, "All fields are required");
  }
  const vehicle = await SELECT.one.from(Vechicles)
        .where({ ID: vechicle_ID });
  if (!vehicle) {
    req.error(404, "Vehicle not found");
  }
});
this.before('CREATE', Orders, async (req) => {
const { order_ID, quantity, vechiclesDep_ID } = req.data;
if (!order_ID || !quantity || !vechiclesDep_ID) {
    req.error(400, "All fields are required");
  }
  const vehicle = await SELECT.one.from(Vechicles)
        .where({ ID: vechiclesDep_ID });

  if (!vehicle) {
    req.error(404, "Vehicle not found");
  }
});
 
 this. on('approveVehicle',async(req)=>{
  const{Vechicles,Dealers,Orders,States}=this.entities;
  const {vechicleID}=req.data;
  const vechilcestatus=await SELECT.one.from(Vechicles).where({vechicleID:vechicleID});
  if(!vechilcestatus) req.error(409,"vechicle id not found");
  vechilcestatus.status="APPROVED";
  await UPDATE(Vechicles).set({ status: "APPROVED" }).where({ vechicleID });
  return vechilcestatus;


 });
 this.on('getTotalOrderValue',async(req)=>{
  const {Vechicles,Dealers,Orders,States}=this.entities;
  const{vechicleID}=req.data;
  const vechCount=await SELECT.one.from(Vechicles).where({vechicleID:vechicleID});
  if(!vechCount) req.error(409,"Vechicleid not found");
  const Ordercount=await SELECT.from(Orders).where({vechiclesDep_ID:vechicleID});
  const totalQuantity = orders.reduce((sum, order) => {
      return sum + parseInt(order.quantity);
  }, 0);
  const totalValue = totalQuantity * price;
  return {
      vechicleID: vehicle.vechicleID,
      totalQuantity: totalQuantity,
      totalOrderValue: totalValue
  };

 });

});

