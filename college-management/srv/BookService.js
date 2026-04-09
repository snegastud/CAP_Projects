const cds=require('@sap/cds');
const { message } = require('@sap/cds/lib/log/cds-error');
const { SELECT, INSERT, UPDATE, DELETE } = require('@sap/cds/lib/ql/cds-ql');

module.exports=cds.service.impl(async function () {
   const{Authors,Books}=this.entities;
    this.on('getExpensiveBooks',async (req)=>{
         // where condition used to filter the record.
        const { Books, Authors } = this.entities; // its refer to the current entites instance what we are projection into the service layer
        const {ID,title,price,stock,author_ID}=req.data;
        const result =await SELECT.from(Books).where({price:{'>=':500}}); // books refer to the enitites objects its loaded frorm the this.entities
        return result; // its return the array of object. // db operations are async
        //and condition used to check the both where +and

        

    });
    // add insert the data
    this.on('addBook',async(req)=>{
        const{Authors,Books}=this.entities;
        // add the data insert into the enitites
        const data=req.data;
        if(!data.ID || !data.title) req.error(409,"id and title are required");
        const addData=await INSERT.into(Books).entries(data);
        return addData;

    });
    this.on('UPDATE',Books,async(req)=>{
        const{Authors,Books}=this.entities;
        //req.params return the array of object
        const idValue=req.params[0].ID;
        const{stock}=req.data;
        if(!stock) req.error(409,"stock values is required")
      
        const idExist=await UPDATE(Books).set({stock}).where({ID:idValue});
        if(!idExist) req.error(404,"ID NOT FOUND");
        await UPDATE(Books).set({stock}).where({ID:idExist});
        const update=await SELECT.one.from(Books).where({ID:idExist});
        return "updated successfully";
});
   this.on('DELETE',Books,async(req)=>{
    const {Books}=this.entities;
    const deleteID=req.params[0].ID;
    // existdeleteID Its return the array of object only here.
    const existDeleteID=await SELECT.one.from(Books).where({ID:deleteID});
    if(!existDeleteID) req.error(404,"ID NOT FOUND");
    await DELETE.from(Books).where({ID:deleteID});
    return {message:`The id${deleteID} sucessfully`};
});
    
});