namespace Book;

//using {cuid} from '@sap/cds/common';

/*entity Books:cuid{
title:String;
desc:String;
genre:Genre @assert.range; // custom data type
author:Association to author;

}

entity author:cuid{
    name:String;
    books:Association to many Books on books.author=$self;
}

//custom data type

type Genre:String enum{
    Mystery; Fiction; Drama;
}*/
entity Authors {
  key ID    : Integer;
      name  : String;
}

entity Books {
  key ID        : Integer;
      title     : String;
      price     : Decimal(10,2);
      stock     : Integer;
      author_ID : Integer;
}