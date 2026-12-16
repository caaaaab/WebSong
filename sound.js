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
    console.log("Samples loaded");
});
const sampsynth = new Tone.Sampler({
            urls:{
                // A3: a3Sample,
                C5: c5Sample,
            },
            release: 1,

    }).toDestination()

const synthc = new Tone.PolySynth(Tone.AMSynth).toDestination();
const synthd = new Tone.PolySynth(Tone.FMSynth).toDestination();

const distortion = new Tone.Distortion(0.3).toDestination();


const bitc = new Tone.BitCrusher(4).toDestination();
synthc.connect(bitc);
synthd.connect(distortion);

const chorus = new Tone.Chorus(10, .1, .4).toDestination();
synthd.connect(chorus);

const synthe = new Tone.AMOscillator().toDestination();
const gain = new Tone.Gain(-.65, Tone.dbToGain()).toDestination();
synthe.connect(gain);
const now = Tone.now();

// document.querySelector("#testplay").addEventListener("click", async function () {
//         await Tone.start();
//         // trigger the attack immediately
//         // synthc.triggerAttackRelease(notes, 4, Tone.now());

        
//         // for (let i = 0; i < 10; i++) {
//         //     //runs 10 sounds
//         //     synth.triggerAttackRelease(note, "8n", now + i * 0.5);
//         //}
//     });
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
        sampsynth.triggerAttackRelease(["A3", "C4", "E4"], "5", Tone.now());
    });   
//});
// grab the map
let csvMap;
var longvar = 1; // variable to adjust the spacing of the notes

let maxtime;
let realmaxtime;

window.addEventListener("csv-map-ready", (event) => {
  csvMap = event.detail;

  //make maxtime variable for getting overall time of sound
    maxtime = csvMap.get(String(csvMap.size))?.Time;
    realmaxtime = maxtime * longvar;
});



    

document.querySelector("#updateLongVar").addEventListener("click", () => {
    longvar = document.querySelector("#longvar").value;
    if (longvar === "") {
        longvar = 1; //if some idiot (me) puts nothing in the box and presses confirm, sets value to 1
        
    }
    realmaxtime = maxtime*longvar
     console.log("Updated note spacing to:", longvar);
     console.log("The new total sound time is", realmaxtime, "seconds.");

     //maxtime * longvar is real time of sound
    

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

//log the size of CSV
// console.log("CSV map is ready. Size:", csvMap.size);
console.log("Playing sound from your CSV with", (csvMap.size), "rows. The length of the sound will be:", realmaxtime, "seconds.");


for (let i = 1; i <= csvMap.size; i++) {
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
   

    // var pctinfo = csvMap.get(step)?.Info;
    //console.log(protocol1)
    if (protocol1 === "TCP") {
        await Tone.start();
        syntha.triggerAttackRelease(splitIp1[3], length1 / 1000, time1 * longvar);
        synthb.triggerAttackRelease(splitIp2[3], length1 / 1000, time1 * longvar);
    }

    if (protocol1 === "DNS") {
        await Tone.start();
        synthe.frequency.value = (splitIp1[3]);
        synthe.start(time1 * longvar);
        synthe.frequency.rampTo(splitIp2[3], length1 / 50, time1 * longvar);
       
       //this has got to be some bullshit, but at least its my bullshit and im proud of it
       //fr though there is no way this is the best way to do this. I love it though and it makes me laugh, which is what I need in this dire time of darkness (writing superlab report)
        let truednstime;
        truednstime = time1 * longvar;
        let truelength;
        truelength = length1 / 50;
        let stoptime;
        stoptime = truednstime + truelength;
        synthe.stop(stoptime);
    }

    if (protocol1 === "UDP") {
        await Tone.start();
        synthc.triggerAttackRelease(splitIp1[0], length1 / 1000, time1 * longvar, .2);
        // synthc.triggerAttackRelease(splitIp1[1] * 2, length1 / 1000, time1 * longvar, .2);
        // synthc.triggerAttackRelease(splitIp1[2] * 2, length1 / 1000, time1 * longvar, .2);
        synthc.triggerAttackRelease(splitIp1[3] * 2, length1 / 1000, time1 * longvar, .2);
        synthd.triggerAttackRelease(splitIp2[0], length1 / 1000, time1 * longvar, .1);
        // synthd.triggerAttackRelease(splitIp2[1] * 3, length1 / 1000, time1 * longvar, .1);
        // synthd.triggerAttackRelease(splitIp2[2] * 3, length1 / 1000, time1 * longvar, .1);
        synthd.triggerAttackRelease(splitIp2[3] * 2, length1 / 1000, time1 * longvar, .1);
    }
        //this sounds like shit, make this better
    if (protocol1 === "QUIC") {
        await Tone.start()
        Tone.loaded().then(() => {
            sampsynth.triggerAttackRelease(splitIp1[3] * 4, length1 / 10000, time1 * longvar, .2);
            // sampsynth.triggerAttackRelease(splitIp2[3] * 2, length1 / 10000, time1 * longvar);
        
        })
    }

    
    // } else {
    //     await Tone.start();
    //     syntha.triggerAttackRelease("F#6", length1 / 1000, time1);
   


}})
