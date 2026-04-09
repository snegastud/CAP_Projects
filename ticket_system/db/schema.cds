using { cuid, managed,sap.common.CodeList} from '@sap/cds/common';

namespace support;

entity Ticket :  managed {
  key ID : String(10);
  customer       : Association to Client;
  subject        : String @title: 'Subject';
  description    : String;
  urgency        : Association to Priority default 'MED';
  status         : Association to TicketStatus default 'NEW';
  conversations  : Composition of many TicketMessage
                    on conversations.ticket = $self;
  createdBy      : String;
}

entity Client : managed {
  key clientID    : String(36);
      firstName   : String;
      lastName    : String;
      fullName    : String = trim(firstName || ' ' || lastName);
      email       : EmailAddress;
      phone       : PhoneNumber;
      tickets     : Association to many Ticket
                      on tickets.customer = $self;
      creditCard  : String(16) @assert.format: '^[1-9]\d{15}$';
      addresses   : Composition of many ClientAddress
                      on addresses.client = $self;
}



entity ClientAddress :  managed {
   key ID : String(10);
  client         : Association to Client;
  street         : String;
  city           : String;
  postalCode     : String;
  country        : String;
}


entity TicketMessage : cuid, managed {
  key ID : String(10);
  ticket         : Association to Ticket;
  author         : String;
  message        : String;
  createdAt      : Timestamp @cds.auto;
}



entity TicketStatus : CodeList {
  key code        : String enum {
        NEW        = 'N';
        ASSIGNED   = 'A';
        IN_PROGRESS= 'I';
        ON_HOLD    = 'H';
        RESOLVED   = 'R';
        CLOSED     = 'C';
  };
  criticality    : Integer;
}

entity Priority : CodeList {
  key code        : String enum {
        HIGH   = 'H';
        MED    = 'M';
        LOW    = 'L';
  };
}


type EmailAddress : String;
type PhoneNumber  : String(15);
