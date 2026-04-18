using {many.db as db} from '../db/manySchema';

service manyApi{
    entity  student as projection on db.Student;
    entity Course as projection on db.Course;
    entity  studentcourse as projection on db.StudentCourse;
    entity user as projection on db.user;

}