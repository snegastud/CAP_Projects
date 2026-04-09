namespace sample.db;

entity Students{
    key id:String;  // its primary key
    name: String;
    //course: Association to  course; // in managed one primary key and foregin key automatically created by using the entities
     courseID:String;
    // course: Association to on course.id = courseID; // this is unmanaged one
    course : Association to course on course.student=$self;
    // self refer to the current enitiy instance
    //while using the self keywork we need to backlink to map the course
}
//  in unmanaged association means we need to assign explicitly
// we need to assign primary key and foregin key using the keyword call on
// managed assocation is join condition managed by capm
// unmanaged assocation is join codition not managed by capm you can manually handle using the on keyword.
// assocation  its loosly coupled
entity course{
    key id: String;
    title : String;
   student: Association to Students 
    //but using the id  we should mention the primary key and forgein key.
}
// one to one
// one to many
// many to many
// many to one
//  capm automatically creating based on that key which are mentioned that relationship
// In assocation have a two types one is call manage another one is call unmanage
// unmanaged assocation explicitly mention all the thing. we need to mention primary key and foregin key by using the keyword call on.
// composition chlid table without parent
/*entity order{
  key id:String;
  item:Composition of many orderItem on item.order=$self;

}
entity orderItem{
    key ID:String;
    product:String;
    order: Association to  order;


}*/