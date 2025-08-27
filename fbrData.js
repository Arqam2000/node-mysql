const resData = [
    {
        "invoiceNumber": "0711401DI1750396082114",
        "dated": "2025-06-20 10:08:02",
        "validationResponse": {
            "statusCode": "00",
            "status": "Valid",
            "error": "",
            "invoiceStatuses": [
                {
                    "itemSNo": "1",
                    "statusCode": "00",
                    "status": "Valid",
                    "invoiceNo": "0711401DI1750396082114-1",
                    "errorCode": "",
                    "error": ""
                },
                {
                    "itemSNo": "2",
                    "statusCode": "00",
                    "status": "Valid",
                    "invoiceNo": "0711401DI1750396082114-2",
                    "errorCode": "",
                    "error": ""
                },
                {
                    "itemSNo": "3",
                    "statusCode": "00",
                    "status": "Valid",
                    "invoiceNo": "0711401DI1750396082114-3",
                    "errorCode": "",
                    "error": ""
                }
            ]
        }
    },
    {
        "invoiceNumber": "0711401DI1750396082115",
        "dated": "2025-06-20 10:08:02",
        "validationResponse": {
            "statusCode": "00",
            "status": "Valid",
            "error": "",
            "invoiceStatuses": [
                {
                    "itemSNo": "1",
                    "statusCode": "00",
                    "status": "Valid",
                    "invoiceNo": "0711401DI1750396082115-1",
                    "errorCode": "",
                    "error": ""
                },
                {
                    "itemSNo": "2",
                    "statusCode": "00",
                    "status": "Valid",
                    "invoiceNo": "0711401DI1750396082115-2",
                    "errorCode": "",
                    "error": ""
                },
                {
                    "itemSNo": "3",
                    "statusCode": "00",
                    "status": "Valid",
                    "invoiceNo": "0711401DI1750396082115-3",
                    "errorCode": "",
                    "error": ""
                }
            ]
        }
    },
    {
        "invoiceNumber": "0711401DI1750396082116",
        "dated": "2025-06-20 10:08:02",
        "validationResponse": {
            "statusCode": "00",
            "status": "Valid",
            "error": "",
            "invoiceStatuses": [
                {
                    "itemSNo": "1",
                    "statusCode": "00",
                    "status": "Valid",
                    "invoiceNo": "0711401DI1750396082116-1",
                    "errorCode": "",
                    "error": ""
                },
                {
                    "itemSNo": "2",
                    "statusCode": "00",
                    "status": "Valid",
                    "invoiceNo": "0711401DI1750396082116-2",
                    "errorCode": "",
                    "error": ""
                },
                {
                    "itemSNo": "3",
                    "statusCode": "00",
                    "status": "Valid",
                    "invoiceNo": "0711401DI1750396082116-3",
                    "errorCode": "",
                    "error": ""
                }
            ]
        }
    }
]
// host 192.168.0.2
const fbrInvoices = [
    {
        "invoiceType": "Sale Invoice",
        "invoiceDate": "2025-05-30",
        "invoiceNumber": "0711401DI1750396082114",
        "sellerBusinessName": "OPAL LABORATORIES (PRIVATE) LIMITED",
        "sellerProvince": "SINDH",
        "sellerAddress": "LC 41, LITE, LANDHI, Korangi Landhi Town",
        "sellerNTNCNIC": "0711401",
        "buyerNTNCNIC": "3110349943331",
        "buyerBusinessName": "JAVED MEDICINE COMPANY",
        "buyerProvince": "PUNJAB",
        "buyerAddress": "24-A HUSSAINABAD,BAHAWALNAGAR, Bahawal Nagar Bahawal Nagar",
        "invoiceRefNo": "",
        "buyerRegistrationType": "Registered",
        "scenarioId": "SN000",
        "items": [
            {
                "hsCode": "3004.1090",
                "productDescription": "Macnaz Oral Drops 20ml (Pink) T/P,Macnaz Oral Gel 10gm T/P,Urodonal Sachet T/P",
                "rate": "18%",
                "uoM": "Packs",
                "quantity": 50,
                "totalValues": 32547.94,
                "valueSalesExcludingST": 27583,
                "salesTaxApplicable": 4964.94,
                "fixedNotifiedValueOrRetailPrice": 0,
                "salesTaxWithheldAtSource": 0.00,
                "extraTax": 0.00,
                "furtherTax": 0.00,
                "sroScheduleNo": "EIGHTH SCHEDULE Table 1",
                "fedPayable": 0.00,
                "discount": 0.00,
                "saleType": "Goods at standard rate (default)",
                "sroItemSerialNo": ""
            },
            {
                "hsCode": "3004.1090",
                "productDescription": "others",
                "rate": "18%",
                "uoM": "Packs",
                "quantity": 100,
                "totalValues": 1180.00,
                "valueSalesExcludingST": 1000,
                "salesTaxApplicable": 180,
                "fixedNotifiedValueOrRetailPrice": 0,
                "salesTaxWithheldAtSource": 0.00,
                "extraTax": 0.00,
                "furtherTax": 0.00,
                "sroScheduleNo": "EIGHTH SCHEDULE Table 1",
                "fedPayable": 0.00,
                "discount": 0.00,
                "saleType": "Goods at standard rate (default)",
                "sroItemSerialNo": ""
            },
            {
                "hsCode": "3004.1090",
                "productDescription": "others",
                "rate": "18%",
                "uoM": "Packs",
                "quantity": 100,
                "totalValues": 1180.00,
                "valueSalesExcludingST": 1000,
                "salesTaxApplicable": 180,
                "fixedNotifiedValueOrRetailPrice": 0,
                "salesTaxWithheldAtSource": 0.00,
                "extraTax": 0.00,
                "furtherTax": 0.00,
                "sroScheduleNo": "EIGHTH SCHEDULE Table 1",
                "fedPayable": 0.00,
                "discount": 0.00,
                "saleType": "Goods at standard rate (default)",
                "sroItemSerialNo": ""
            }
        ]
    },
    {
        "invoiceType": "Sale Invoice",
        "invoiceDate": "2025-05-30",
        "invoiceNumber": "0711401DI1750396082115",
        "sellerBusinessName": "OPAL LABORATORIES (PRIVATE) LIMITED",
        "sellerProvince": "SINDH",
        "sellerAddress": "LC 41, LITE, LANDHI, Korangi Landhi Town",
        "sellerNTNCNIC": "0711401",
        "buyerNTNCNIC": "3110349943331",
        "buyerBusinessName": "JAVED MEDICINE COMPANY",
        "buyerProvince": "PUNJAB",
        "buyerAddress": "24-A HUSSAINABAD,BAHAWALNAGAR, Bahawal Nagar Bahawal Nagar",
        "invoiceRefNo": "",
        "buyerRegistrationType": "Registered",
        "scenarioId": "SN000",
        "items": [
            {
                "hsCode": "3004.1090",
                "productDescription": "Macnaz Oral Drops 20ml (Pink) T/P,Macnaz Oral Gel 10gm T/P,Urodonal Sachet T/P",
                "rate": "18%",
                "uoM": "Packs",
                "quantity": 50,
                "totalValues": 32547.94,
                "valueSalesExcludingST": 27583,
                "salesTaxApplicable": 4964.94,
                "fixedNotifiedValueOrRetailPrice": 0,
                "salesTaxWithheldAtSource": 0.00,
                "extraTax": 0.00,
                "furtherTax": 0.00,
                "sroScheduleNo": "EIGHTH SCHEDULE Table 1",
                "fedPayable": 0.00,
                "discount": 0.00,
                "saleType": "Goods at standard rate (default)",
                "sroItemSerialNo": ""
            },
            {
                "hsCode": "3004.1090",
                "productDescription": "others",
                "rate": "18%",
                "uoM": "Packs",
                "quantity": 100,
                "totalValues": 1180.00,
                "valueSalesExcludingST": 1000,
                "salesTaxApplicable": 180,
                "fixedNotifiedValueOrRetailPrice": 0,
                "salesTaxWithheldAtSource": 0.00,
                "extraTax": 0.00,
                "furtherTax": 0.00,
                "sroScheduleNo": "EIGHTH SCHEDULE Table 1",
                "fedPayable": 0.00,
                "discount": 0.00,
                "saleType": "Goods at standard rate (default)",
                "sroItemSerialNo": ""
            },
            {
                "hsCode": "3004.1090",
                "productDescription": "others",
                "rate": "18%",
                "uoM": "Packs",
                "quantity": 100,
                "totalValues": 1180.00,
                "valueSalesExcludingST": 1000,
                "salesTaxApplicable": 180,
                "fixedNotifiedValueOrRetailPrice": 0,
                "salesTaxWithheldAtSource": 0.00,
                "extraTax": 0.00,
                "furtherTax": 0.00,
                "sroScheduleNo": "EIGHTH SCHEDULE Table 1",
                "fedPayable": 0.00,
                "discount": 0.00,
                "saleType": "Goods at standard rate (default)",
                "sroItemSerialNo": ""
            }
        ]
    },
    {
        "invoiceType": "Sale Invoice",
        "invoiceDate": "2025-05-30",
        "invoiceNumber": "0711401DI1750396082116",
        "sellerBusinessName": "OPAL LABORATORIES (PRIVATE) LIMITED",
        "sellerProvince": "SINDH",
        "sellerAddress": "LC 41, LITE, LANDHI, Korangi Landhi Town",
        "sellerNTNCNIC": "0711401",
        "buyerNTNCNIC": "3110349943331",
        "buyerBusinessName": "JAVED MEDICINE COMPANY",
        "buyerProvince": "PUNJAB",
        "buyerAddress": "24-A HUSSAINABAD,BAHAWALNAGAR, Bahawal Nagar Bahawal Nagar",
        "invoiceRefNo": "",
        "buyerRegistrationType": "Registered",
        "scenarioId": "SN000",
        "items": [
            {
                "hsCode": "3004.1090",
                "productDescription": "Macnaz Oral Drops 20ml (Pink) T/P,Macnaz Oral Gel 10gm T/P,Urodonal Sachet T/P",
                "rate": "18%",
                "uoM": "Packs",
                "quantity": 50,
                "totalValues": 32547.94,
                "valueSalesExcludingST": 27583,
                "salesTaxApplicable": 4964.94,
                "fixedNotifiedValueOrRetailPrice": 0,
                "salesTaxWithheldAtSource": 0.00,
                "extraTax": 0.00,
                "furtherTax": 0.00,
                "sroScheduleNo": "EIGHTH SCHEDULE Table 1",
                "fedPayable": 0.00,
                "discount": 0.00,
                "saleType": "Goods at standard rate (default)",
                "sroItemSerialNo": ""
            },
            {
                "hsCode": "3004.1090",
                "productDescription": "others",
                "rate": "18%",
                "uoM": "Packs",
                "quantity": 100,
                "totalValues": 1180.00,
                "valueSalesExcludingST": 1000,
                "salesTaxApplicable": 180,
                "fixedNotifiedValueOrRetailPrice": 0,
                "salesTaxWithheldAtSource": 0.00,
                "extraTax": 0.00,
                "furtherTax": 0.00,
                "sroScheduleNo": "EIGHTH SCHEDULE Table 1",
                "fedPayable": 0.00,
                "discount": 0.00,
                "saleType": "Goods at standard rate (default)",
                "sroItemSerialNo": ""
            },
            {
                "hsCode": "3004.1090",
                "productDescription": "others",
                "rate": "18%",
                "uoM": "Packs",
                "quantity": 100,
                "totalValues": 1180.00,
                "valueSalesExcludingST": 1000,
                "salesTaxApplicable": 180,
                "fixedNotifiedValueOrRetailPrice": 0,
                "salesTaxWithheldAtSource": 0.00,
                "extraTax": 0.00,
                "furtherTax": 0.00,
                "sroScheduleNo": "EIGHTH SCHEDULE Table 1",
                "fedPayable": 0.00,
                "discount": 0.00,
                "saleType": "Goods at standard rate (default)",
                "sroItemSerialNo": ""
            }
        ]
    }
]

for (const invoice of fbrInvoices) {
    
    const invoiceNumber = invoice.invoiceNumber;

    let newItems = invoice.items.map((item, index) => {
        const items = []
        items.push({...item, invoiceNumber: `${invoiceNumber}-${resData[0].validationResponse.invoiceStatuses[index].itemSNo}` });
        // console.log(items)
        return items;
    })

    invoice.items.push(...newItems.flat());
    
    console.log("invoice",invoice)
    
}


