sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheTicketMessagesList.iSeeThisPage();
            Then.onTheTicketMessagesList.onTable().iCheckColumns(3, {"author":{"header":"Author"},"message":{"header":"Message"},"createdAt":{"header":"Created At"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheTicketMessagesList.onFilterBar().iExecuteSearch();
            
            Then.onTheTicketMessagesList.onTable().iCheckRows();

            When.onTheTicketMessagesList.onTable().iPressRow(0);
            Then.onTheTicketMessagesObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});