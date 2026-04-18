namespace many.db;

entity Student{
    key ID:Integer;
    name:String;

    Course:Composition of  many  StudentCourse on Course.studentID=$self;
}

entity Course{
    key ID:Integer;
    coursename:String;
    Student:Composition  of many StudentCourse on Student.courseID=$self;

}
entity StudentCourse{
    key studentID:Association to Student;
    key courseID:Association to Course;
}

entity user{
    key ID:Integer;
    name:String default 'UNKNOWN';
    status:String;

}