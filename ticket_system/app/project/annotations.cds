using SupportService as service from '../../srv/service';

annotate service.Tickets with @(

    // ✅ TABLE (List Page)
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Value : subject,
            Label : 'Subject'
        },
        {
            $Type : 'UI.DataField',
            Value : description,
            Label : 'Description'
        },
        {
            $Type : 'UI.DataField',
            Value : customer.fullName,   // ✅ improved
            Label : 'Client Name'
        },
        {
            $Type : 'UI.DataField',
            Value : urgency_code,
            Label : 'Priority'
        },
        {
            $Type : 'UI.DataField',
            Value : status_code,
            Label : 'Status'
        }
    ],

    // ✅ OBJECT PAGE SECTIONS
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Ticket Details',
            ID : 'TicketsDetails',
            Target : '@UI.FieldGroup#TicketsDetails'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Client Details',     // ✅ NEW
            Target : 'customer/@UI.FieldGroup#ClientDetails'
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Messages',           // ✅ NEW
            Target : 'conversations/@UI.LineItem'
        }
    ],

    // ✅ MAIN DETAILS
    UI.FieldGroup #TicketsDetails : {
        $Type : 'UI.FieldGroupType',
        Data : [
            { Value : subject },
            { Value : description },
            { Value : status_code },
            { Value : urgency_code }
        ]
    },

    // ✅ FILTERS
    UI.SelectionFields : [
        status_code,
        subject
    ]
);


// ✅ CLIENT DETAILS SECTION
annotate service.Clients with @(
    UI.FieldGroup #ClientDetails : {
        $Type : 'UI.FieldGroupType',
        Data : [
            { Value : fullName },
            { Value : email },
            { Value : phone }
        ]
    }
);


// ✅ MESSAGES TABLE
annotate service.TicketMessages with @(
    UI.LineItem : [
        { Value : author, Label : 'Author' },
        { Value : message, Label : 'Message' },
        { Value : createdAt, Label : 'Created At' }
    ]
);


// ✅ LABEL FIX
annotate service.Tickets with {
    status @Common.Label : 'Status'
};
