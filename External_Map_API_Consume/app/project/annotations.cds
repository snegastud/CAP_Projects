using geoService.geo as service from '../../srv/geoLocation';
annotate service.Location with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'input',
                Value : input,
            },
            {
                $Type : 'UI.DataField',
                Label : 'latitude',
                Value : latitude,
            },
            {
                $Type : 'UI.DataField',
                Label : 'longitude',
                Value : longitude,
            },
            {
                $Type : 'UI.DataField',
                Label : 'address',
                Value : address,
            },
            {
                $Type : 'UI.DataField',
                Label : 'city',
                Value : city,
            },
            {
                $Type : 'UI.DataField',
                Label : 'state',
                Value : state,
            },
            {
                $Type : 'UI.DataField',
                Label : 'country',
                Value : country,
            },
            {
                $Type : 'UI.DataField',
                Label : 'pincode',
                Value : pincode,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'input',
            Value : input,
        },
        {
            $Type : 'UI.DataField',
            Label : 'latitude',
            Value : latitude,
        },
        {
            $Type : 'UI.DataField',
            Label : 'longitude',
            Value : longitude,
        },
        {
            $Type : 'UI.DataField',
            Label : 'address',
            Value : address,
        },
        {
            $Type : 'UI.DataField',
            Label : 'city',
            Value : city,
        },
    ],
    UI.SelectionFields : [
        input,
    ],
);

annotate service.Location with {
    input @Common.Label : 'input'
};

