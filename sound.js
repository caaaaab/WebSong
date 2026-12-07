import * as Tone from "tone";
//create a synth and connect it to the main output (your speakers)
const synth = new Tone.Synth().toDestination();
var notes = "C4";
function updateInput() {
    document.getElementById('note').value = 'updatedInput';
}

const now = Tone.now();
document.querySelector("#play").addEventListener("click", async function () {
        await Tone.start();
        // trigger the attack immediately
        synth.triggerAttack(notes, now);
        // for (let i = 0; i < 10; i++) {
        //     //runs 10 sounds
        //     synth.triggerAttackRelease(note, "8n", now + i * 0.5);
        //}
    });
document.querySelector("#stop").addEventListener("click", async function () {
        synth.triggerRelease(now); 
    })
// document.querySelector("#play2").addEventListener("click", async function () {
//         await Tone.start();
//         synth.triggerAttack("E4", now);
// })

document.querySelector("#update").addEventListener("click", () => {
    notes = document.querySelector("#note").value;
})


// grab the map
let csvMap;

window.addEventListener("csv-map-ready", (event) => {
  csvMap = event.detail;
});
var longvar = 1; // variable to adjust the spacing of the notes

document.querySelector("#updateLongVar").addEventListener("click", () => {
    longvar = document.querySelector("#longvar").value;
    console.log("Updated longvar to:", longvar);
});
const syntha = new Tone.PolySynth(Tone.Synth).toDestination();
const synthb = new Tone.PolySynth(Tone.FMSynth).toDestination();

//when the playcsv button is pressed start the audio function
document.querySelector("#playCSV").addEventListener("click", async function () {
    if (!csvMap) {
        console.error("CSV map is not ready yet.");
        return;
    }
console.log("CSV map is ready. Size:", csvMap.size);

for (let i = 1; i < csvMap.size; i++) {
    let step = String(i);
    var time1 = csvMap.get(step)?.Time;
    // console.log("Time for row ", step, ":", time1);

    var length1 = csvMap.get(step)?.Length;
    // console.log("Length for row ", step, ":", length1);

    let Ip1 = csvMap.get(step)?.Source;
    // console.log("IP for row ", step, ":", Ip1);
    const splitIp1 = Ip1.split(".")
    // console.log("IP for row ", step, ":", splitIp1[0]);

    let Ip2 = csvMap.get(step)?.Destination;
    // console.log("IP for row ", step, ":", Ip2);
    const splitIp2 = Ip2.split(".")
    // console.log("IP for row ", step, ":", splitIp2[0]);

    let protocol1 = csvMap.get(step)?.Protocol; // get the protocol of row 1
    if (protocol1 === "TCP") {
        await Tone.start();
        syntha.triggerAttackRelease(splitIp1[0], length1 / (1000 * (longvar)), time1 * longvar);
        synthb.triggerAttackRelease(splitIp2[0], length1 / (1000 * (longvar)), time1 * longvar);
    }
    if (protocol1 === "UDP") {
        await Tone.start();
        syntha.triggerAttackRelease(splitIp1[0], length1 / (1000 * (longvar)), time1 * longvar);
        syntha.triggerAttackRelease(splitIp1[1], length1 / (1000 * (longvar)), time1 * longvar);
        syntha.triggerAttackRelease(splitIp1[2], length1 / (1000 * (longvar)), time1 * longvar);
        synthb.triggerAttackRelease(splitIp2[0], length1 / (1000 * (longvar)), time1 * longvar);
        synthb.triggerAttackRelease(splitIp2[1], length1 / (1000 * (longvar)), time1 * longvar);
        synthb.triggerAttackRelease(splitIp2[2], length1 / (1000 * (longvar)), time1 * longvar);
    }
    // } else {
    //     await Tone.start();
    //     syntha.triggerAttackRelease("F#6", length1 / 1000, time1);
    }

    

});
