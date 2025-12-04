const base  = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        testDataForOrder: {
            username: "supriya.pandit019@gmail.com",
            password: "Pramod@01",
            productName: "ZARA COAT 3"

        }
    }
)