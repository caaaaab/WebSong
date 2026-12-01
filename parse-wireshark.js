const PCAPNGParser = require('pcap-ng-parser');
const pcapNgParser = new PCAPNGParser();
const filestream = require('fs').createReadStream('wireshark sample.pcapng'); 

filestream.pipe(pcapNgParser)
    .on ('data', parsedPacket => {
        console.log(parsedPacket);
    })
    .on('interface', interfaceInfo => {
        console.log(interfaceInfo)
    })