const cds = require('@sap/cds');

module.exports=cds.service.impl(async function(){

const { Vendors,VendorProfile,VendorContacts,PurchaseRequests,PurchaseItems,Products,RequestProducts} =this.entities;
this.before('CREATE',Vendors, async(req)=>{
    const {name,email,registrationNo}=req.data;
    if(!name){
        req.error(400,"Name is required");
    }
    if(!email){
        req.error(400,"Email is required");
    }
    if (!registrationNo) req.error(400, "Registration number is required");
    const exist=await SELECT.one.from(Vendors).where({email});
    if(exist){
        req.error("Email is already exists");
    }
    const regExist =await SELECT.one.from(Vendors).where({registrationNo});
    if(regExist){
        req.error("Vendor with this registration number already exists");
    }
   if (!req.data.status) {
    req.data.status = "PENDING_APPROVAL";
   }

    const allowed = ["PENDING_APPROVAL", "ACTIVE", "INACTIVE"];
    if (!allowed.includes(req.data.status)) {
    req.error(400, "Invalid vendor status");
    }
});
this.before('UPDATE', Vendors, async (req) => {
    if (req.data.status) {
        const allowed = ["PENDING_APPROVAL", "ACTIVE", "INACTIVE"];
        if (!allowed.includes(req.data.status)) {
            req.error(400, "Invalid vendor status");
        }
    }
});



});
