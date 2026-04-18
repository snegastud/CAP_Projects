const cds=require('@sap/cds');

module.exports=cds.service.impl(function(){

    const {user}=this.entities;

    this.on('READ',user,async(req)=>{

       // const id =req.params[0].ID;
      // return await SELECT .from(user).columns('ID','name').where({status:'active',name:'snega'});

      const value=await SELECT.from(user);

      const data=value.filter(x=>{
        if(x.status==='active' || x.status==='pending'){
            return x.status;
        }
      })

      return data;

    });

    this.on('CREATE',user,async(req)=>{

        const{ID,name,status}=req.data;

        await INSERT.into(user).entries(req.data);

       
        

        return req.data;
    })
})