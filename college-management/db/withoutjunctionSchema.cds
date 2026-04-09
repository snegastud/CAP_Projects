namespace withoutjunction;

using { cuid } from '@sap/cds/common';

entity Projects:cuid{
 name:String;
 member:Composition of many {key user:Association  to Users};
};
entity Users:cuid{
    name:String;
    project: Composition of many Projects.member on project.user=$self;
}