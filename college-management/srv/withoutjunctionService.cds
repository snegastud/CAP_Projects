using {withoutjunction as wf} from '../db/withoutjunctionSchema';

service junctionApi{
    entity Projects as projection on wf.Projects;
    entity Users as projection on wf.Users;
    //entity Projectmember as projection on wf.Projects.member;
}
