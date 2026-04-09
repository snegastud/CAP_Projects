namespace employee.srv;
using {employee.db as emp} from '../db/functionactionSchema';

service employeeApi{
 entity Employee as projection on emp.Employee;
 function getTotalSalary(empId:UUID)
    //passing the parameter
    returns Decimal(10,2);

action PromoteEmployee(empId:UUID,newRole:String);
}
/*custom actions
 function and actions
 function You only want to read data,No database change No insert/update/delete,function is do read only operation
 actions
 Data will change,Insert / Update / Delete,Business logic modifies DB
 action is used for post. function is used for get.*/
