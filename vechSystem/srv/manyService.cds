using {many.db as db} from '../db/data/manySchema';

service ManyApi{
    entity course as projection on db.Course;
    entity student as projection on db.Student;
    entity coursestudent as projection on db.StudentCourse;
}