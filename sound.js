import * as Tone from "tone";
//create a synth and connect it to the main output (your speakers)
const synth = new Tone.Synth().toDestination();
var notes = "C4";
function updateInput() {
    document.getElementById('note').value = 'updatedInput';
}
import { ToneAudioBuffer } from "tone";
const a3Sample = new URL("./samples/A3.wav", import.meta.url).href;
const c5Sample = new URL("./samples/samples_xylophone_C5.mp3", import.meta.url).href;
const buffer = new ToneAudioBuffer(a3Sample, () => {
    console.log("loaded");
});
const sampsynth = new Tone.Sampler({
            urls:{
                A3: a3Sample,
                C5: c5Sample,
            },
            release: 1,

    }).toDestination()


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
document.querySelector("#samplePlay").addEventListener("click", async () => {
        await Tone.start();
        await Tone.loaded();
        sampsynth.triggerAttackRelease(["A3", "C5"], "5", Tone.now());
    });   
//});
// grab the map
let csvMap;

window.addEventListener("csv-map-ready", (event) => {
  csvMap = event.detail;
});
var longvar = 1; // variable to adjust the spacing of the notes

document.querySelector("#updateLongVar").addEventListener("click", () => {
    longvar = document.querySelector("#longvar").value;
    if (longvar === "") {
        longvar = 1; //if some idiot (me) puts nothing in the box and presses confirm, sets value to 1
}
     console.log("Updated longvar to:", longvar);
});
const syntha = new Tone.PolySynth(Tone.Synth).toDestination();
const synthb = new Tone.PolySynth(Tone.FMSynth).toDestination();







//when the playcsv button is pressed start the audio function

//for some reason you need to reload the page every time to play a new file.
//maybe because it uses const to declare csv but I dont feel like breaking more stuff rn to fix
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
    let splitIp1 = Ip1.split(".")
    // console.log("IP for row ", step, ":", splitIp1[0]);

    let Ip2 = csvMap.get(step)?.Destination;
    // console.log("IP for row ", step, ":", Ip2);
    let splitIp2 = Ip2.split(".")
    // console.log("IP for row ", step, ":", splitIp2[0]);

    let protocol1 = csvMap.get(step)?.Protocol; // get the protocol of row 1
    if (protocol1 === "TCP") {
        await Tone.start();
        syntha.triggerAttackRelease(splitIp1[2], length1 / 1000, time1 * longvar);
        synthb.triggerAttackRelease(splitIp2[2], length1 / 1000, time1 * longvar);
    }
    if (protocol1 === "UDP") {
        await Tone.start();
        syntha.triggerAttackRelease(splitIp1[0], length1 / 1000, time1 * longvar);
        syntha.triggerAttackRelease(splitIp1[1], length1 / 1000, time1 * longvar);
        syntha.triggerAttackRelease(splitIp1[2], length1 / 1000, time1 * longvar);
        synthb.triggerAttackRelease(splitIp2[0], length1 / 1000, time1 * longvar);
        synthb.triggerAttackRelease(splitIp2[1], length1 / 1000, time1 * longvar);
        synthb.triggerAttackRelease(splitIp2[2], length1 / 1000, time1 * longvar);
    }

    //this sounds like shit, make this better
    if (protocol1 === "QUIC") {
        await Tone.start()
        Tone.loaded().then(() => {
            sampsynth.triggerAttackRelease(splitIp1[2], length1 / 10000, time1 * longvar);


    });
    // } else {
    //     await Tone.start();
    //     syntha.triggerAttackRelease("F#6", length1 / 1000, time1);
    }

    

}})
