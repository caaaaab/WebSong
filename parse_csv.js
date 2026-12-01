const csv = require('csv-parser')
//const fs = require('fs')
//const results = [];
// make maps for getting data
const ipMapSrc = new Map();
const ipMapDest = new Map();
const protocolMap = new Map();
const lengthmap = new Map();
const infoMap = new Map();
const file = document.getElementById('csvFile').files[0];

document.querySelector('#csvFile').addEventListener('change', async(event) => {
     const file = event.target.files[0];
    if (!file) return;

    const results = [];
    fs.createReadStream(file)
        .pipe(csv({
            mapHeaders: ({ header }) => header === 'No.' ? 'Num' : header
        }))
        .on('data', (data) => {
            results.push(data)
            // Map the source IP to the row number
            ipMapSrc.set(data.Num, data.Source);
            // map destination ip
            ipMapDest.set(data.Num, data.Destination);
            // map protocal types
            protocolMap.set(data.Num, data.Protocol);
            // map packet length
            lengthmap.set(data.Num, data.Length);
            // map packet info (prob wont use)
            infoMap.set(data.Num, data.Info);
        })
        //logging 
        .on('end', () => {
            console.log(ipMapSrc.get('1'));
            console.log(ipMapDest.get('1'));
            console.log(lengthmap.get('1'));
            console.log(infoMap.get('1'));
            console.log(protocolMap.get('1'));
            const ipmap1 = ipMapSrc.get('1');
        })

});
 