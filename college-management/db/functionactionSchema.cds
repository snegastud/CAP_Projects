namespace employee.db;

entity Employee{
    key ID:UUID;
    name:String;
    role:String;
    salary:Decimal(10,2);
    isActive:Boolean default true;
}
