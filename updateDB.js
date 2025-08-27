const { postToFbr } = require("./postToFbr.js");
const dbcn = require('./dbconfig.js');
const oracledb = require('oracledb');
const { fetchData } = require("./getFromDB.js");
oracledb.initOracleClient({ libDir: 'C:\\instantclient_23_5' });

async function updateLocalDatabase(data, response) {
    let connection;
    try {
        connection = await oracledb.getConnection(dbcn);

        // console.log("data", data)
        // console.log("res", response)
        // console.log("invoice statuses", response[0].validationResponse.invoiceStatuses)
        // console.log("invoice statuses", response[1].validationResponse.invoiceStatuses)
        // console.log("invoice statuses", response[2].validationResponse.invoiceStatuses)
        // console.log("invoice statuses", response[3].validationResponse.invoiceStatuses)
        
        const updatedData = data.map((item, index) => ({
            ...item,
            invoiceNumber: response[index].invoiceNumber || null
        }));
        // console.log("Updated data", updatedData)
        // console.log("data.invoiceNumber", data[0].invoiceNumber)
        console.log("response.invoiceNumber", response[0].invoiceNumber)
        console.log("updatedData.invoiceNumber", updatedData[0].invoiceNumber)

        for (let i = 0; i < updatedData.length; i++) {
            if (updatedData[i].invoiceNumber != null) {
                const result = await connection.execute(
                    `UPDATE sinv SET FBRINVOICE = :invoiceNo
                 WHERE sale = :sale`,
                    {
                        invoiceNo: updatedData[i].invoiceNumber,
                        sale: updatedData[i].sale
                        // fdate: response[i].dated
                    }
                );

                for (let j = 0; j < updatedData[i].items.length; j++) {

                    const res = await connection.execute("update dc_detail set ifbr=:ifbr  where dc=:dc and sq=:sq", {
                        ifbr: response[i]?.validationResponse?.invoiceStatuses[j]?.invoiceNo,
                        dc: updatedData[i].dc,
                        sq: updatedData[i]?.items[j].SQ
                    })
                }
            } else {
                const result = await connection.execute(`update sinv set ns='E' WHERE sale = :sale`, {
                    sale: updatedData[i].sale
                })

                console.log("updated result", result)

                for (let j = 0; j < updatedData[i].items.length; j++) {
                    const itemsResult = await connection.execute(`UPDATE DC_DETAIL SET NSD=:ERORTEXT where dc=:dc and sq=:sq`, {
                        ERORTEXT: response[i].validationResponse.invoiceStatuses[j].error,
                        dc: updatedData[i].dc,
                        sq: updatedData[i]?.items[j].SQ
                    })
                    console.log("items result", itemsResult)
                }
            }

        }

        await connection.commit();

        console.log('Local database updated successfully.');

    } catch (error) {
        console.error('Error updating local database:', error);
        throw error;
    } finally {
        if (connection) await connection.close();
    }
}

// updateLocalDatabase()

module.exports = {
    updateLocalDatabase
}