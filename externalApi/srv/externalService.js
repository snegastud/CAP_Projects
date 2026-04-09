const cds=require('@sap/cds');

module.exports = cds.service.impl(async function() {
    //const { A_AddressEmailAddress}=this.entities;
    const {A_AddressEmailAddress,details, A_BusinessPartner} = this.entities;
    let top=10;
    let skip=0;
   
    const s4=await cds.connect.to('API_BUSINESS_PARTNER');
    this.on('READ',A_AddressEmailAddress, async(req)=>{
    req.query.SELECT.limit ={rows:{val: top},offset:{val:skip}} ;
    console.log("req.query",req.query);
    const businessPartner=await s4.run(req.query);
    await UPSERT.into(details).entries(businessPartner)
    console.log(businessPartner);
    skip += 10
    return businessPartner;

    });
   
    this.on('READ',A_BusinessPartner, async (req) => {
    req.query.SELECT.limit ={rows:{val: top},offset:{val:skip}}
    const businessPartner = await s4.run(req.query);
    await UPSERT.into(A_BusinessPartner).entries(businessPartner)
    console.log(businessPartner);  
    skip += 10
    return businessPartner;
   
  })
});