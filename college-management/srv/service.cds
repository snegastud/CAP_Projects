// service its used to projecting the entity or projecting the services
namespace sample.db;
using { sample.db as db } from '../db/schema';

service Studentsapi {

entity Students as projection on db.Students; //  entitiy students is projection of student table
entity course  as projection on db.course;
}
// cf traget its used to see the org name and space details
// cds deploy -- to hana its used to create a scehma in cloud foundary deployment .
// cds build --for hana its used to create hdb views and table . its used to convert cqn to convert into sql format view
// once hbs views is created .next you will create cds deploy --to hana
//cf login its a validate the authicate user to use the hana instance to deploy could foundary
// cds watch --profile hybird whenever it will give the profile(name like hybrid). its going to the cdsrc-private.json file inside.and from there it will fetch all details from these cloud foundary.
//npm i @cap-js/hana  
// cds watch its work on the local system
/*  decl: 'srv/services.cds:4',
  impl: 'srv/services.js'
}
[cds] - server listening on { url: 'http://localhost:4004' }
[cds] - server v9.7.1 launched in 331 ms
[cds] - [ terminate with ^C ]


        ___________________________
 
[cds] - loaded model from 4 file(s):
 
  srv/services.cds
  srv/service.cds
  db/schemas.cds
  db/schema.cds

[cds] - using bindings from: { registry: '~/.cds-services.json' }
[cds] - connect to db > hana {
  database_id: 'dcfcbd6f-c7ee-4ca8-91c8-c25557ac9b93',
  host: 'dcfcbd6f-c7ee-4ca8-91c8-c25557ac9b93.hna1.prod-us10.hanacloud.ondemand.com',
  port: '443',
  driver: 'com.sap.db.jdbc.Driver',
  url: 'jdbc:sap://dcfcbd6f-c7ee-4ca8-91c8-c25557ac9b93.hna1.prod-us10.hanacloud.ondemand.com:443?encrypt=true&validateCertificate=true&currentschema=73EC6163A3B44AA3820432457019BA54',
  schema: '73EC6163A3B44AA3820432457019BA54',
  certificate: '...',
  hdi_user: '73EC6163A3B44AA3820432457019BA54_25BPOFUXVB6EU1E08G6FIM3QT_DT',
  hdi_password: '...',
  user: '73EC6163A3B44AA3820432457019BA54_25BPOFUXVB6EU1E08G6FIM3QT_RT',
  password: '...'*/
  // interview point how will connect database
  // what are the profiles are there
  // in whcih scen to use which profile