namespace book.srv;

using {Book as bk} from '../db/BookSchema';

service Bookapi{
    entity Books as projection on bk.Books;
    entity Authors as projection on bk.Authors;
  

  action getExpensiveBooks() returns array of Books;
  action addBook(
 ID : Integer,
 title : String,
 price : Integer,
 stock : Integer,
 author_ID : Integer

  ) returns Books ;
  //action updateStock(ID:Integer,stock:Integer) returns Books;
  action deleteBook();

}
