const cds=require('@sap/cds');
const { UPDATE } = require('@sap/cds/lib/ql/cds-ql');
/**
 * const cds = require('@sap/cds') imports the SAP CAP runtime library into the Node.js service layer.
 *  It allows us to use CAP features like event handlers, service definitions, and database queries. 
 * Without this import, the file will run as normal Node.js, but CAP functionalities will not work.
 */

module.exports=cds.service.impl(function(){
  // this line exports service implementation so that cap runtime load that service file.after that you can write you logic here.
  const { customer, vechicle,dealers,orders,states,payment}=this.entities;
  
  // hook events are define in two type one is directly create a entity as a string . 
  // another one method is this. entities to access the currect service entity after we can use hook events.
  // the directly use string as a problem typo info error. so cap its will throw the error
  // second destructing after we can use that entities name. its will avoid the type info here.
  this.before('CREATE',customer,async(req)=>{
    
    const {customer_ID,customerName,customerEmail, phoneNumber,address}=req.data;

    if(!customer_ID){
        req.error(400,"customerid is required");
    }
     
    if(customerName && customerName[0] !== customerName[0].toUpperCase()){

        req.error(400,"customerName first letter start with capital letter");
   

    }
    if(!customerEmail.includes('@') || !customerEmail.includes('.') ){
        req.error(400,"Invalid email format is needed");
    }

    if(!phoneNumber ||phoneNumber.length!==10){
        req.error(400,"phoneNumber must be 10 digit")
    }

    if(!address){
        req.error(400,"address is required here")
    }
  });
    
  this.before('CREATE',vechicle,async(req)=>{
    const {ID,modelName,oldPrice,price,vechicleID,state_stateID,status}=req.data;

    if(!ID){
        req.reject(400,'Id is required');
    }
    if(!modelName){
        req.reject(400,"model name is required");
    }

    if(!price ||  price<= 0  ){
        req.reject(400,"price should be greater than 0");
    }
    if(price>50000){
        req.data.status='AVAILABLE';
    }
    else{
        req.data.status='PENDING';
    }

    if(!vechicleID){
        req.reject(400,"vechicleID is required");
    }
    const stateId=await SELECT.one.from(states).where({stateID:state_stateID});

    if(!stateId){
        req.error(400,"stateID is not found");

    }
  });

  /*this.on('READ',customer,async(req)=>{
   // req.event inside its stored operation type 
    console.log(req.event);

    const customers=await SELECT.from(customer);

    const data =customers.filter(x=>{
      return  x.customerName.startsWith('S');
    })
   
   return data;
      
    
  })

  this.on('READ',vechicle,async(req)=>{

    const Vech=await SELECT.from(vechicle);
    console.log(Vech);

   /* const data =Vech.filter(x=>{
        if(x.price>5000){
            return x.price;
        }
    });
    return data;*/

    /*const data=Vech.filter(x=>x.price>50000).sort((a,b)=>(b.price-a.price));
    return data;*/

    /*const data =Vech.map(x=>{
     return { 
        VechId:x.ID,
        VechName:x.modelName,
        VechPrice:x.price
     }

    })
    return data;*/

/*    return Vech.map(n => {
    if (n.status === 'SOLD') {
        delete n.status;
    }
    return n;
});
     

  });*/


  /*this.before('READ',vechicle,async(req)=>{
     
 const filter = JSON.stringify(req.query);

    if (filter.includes('price')) {
        req.reject(400, "Filtering by price is not allowed");
    }
  })*/

    /*this.on('UPDATE',vechicle,async(req)=>{
        
        const Id=req.params[0].ID;
        
        var currentPrice=req.data.price;

        var value= await SELECT.one.from(vechicle).where({ID:Id});

        if(!value){
            req.error(404,"Id not found");
        }
        
        var oldprice=value.price;

        if(oldprice!==currentPrice){
            req.data.oldPrice=oldprice;
           
        }

        await UPDATE(vechicle).set(req.data).where({ID:Id});

        const read=await SELECT.one.from(vechicle).where({ID:Id});

        return read;

    
  

    })*/

    this.on('DELETE',vechicle,async(req)=>{

        const {ID}=req.params[0];

        const id=await SELECT.one.from(vechicle).where({ID});

        if(!id){
            req.error(404,"id not found");

        }
        
        return {
            message:`id deleted successfully ${ID}`}
    })

    this.on('UPDATE',vechicle,async(req)=>{

     const id=req.params[0].ID;

     const Newstatus=req.data.status;

     const value=await SELECT.one.from(vechicle).where({ID:id});

     if(!value){
        req.error(404,"ID is not found");

     }
      if(value.status==='PENDING'){
        req.data.status=Newstatus;

     }
     
       await UPDATE(vechicle).set(req.data).where({ID:id});

       const data=await SELECT.one.from(vechicle).where({ID:id});

       return data;



      


    })
});




