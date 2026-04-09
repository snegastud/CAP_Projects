const cds=require('@sap/cds');
const { UPDATE } = require('@sap/cds/lib/ql/cds-ql');

module.exports=cds.service.impl(async function(){

const {Employee} =this.entities;

console.log(Employee); // its help to receive the what data its actually come inside 

this.on('getTotalSalary',async(req)=>{
    const {empId} =req.data;
    
    if(!empId) req.error(404,'empid must be required');
   
    const emp=await SELECT.from(Employee).where({ID:empId});

    console.log(emp);

    return emp[0].salary*12;
});
this.on('PromoteEmployee',async(req)=>{
    const {empId,newRole} =req.data;
    
    if(!empId) req.error(404,'empid must be required');
    if(!newRole) req.error(404,'empRole must be required');
   
    const emp=await UPDATE(Employee).set({role:newRole}).where({ID:empId});

    console.log(emp);
    const Updateemp=await SELECT.from(Employee).where({ID:empId});
    console.log(Updateemp);
    return `Employee ${empId} employee role ${newRole}`;
});
} );