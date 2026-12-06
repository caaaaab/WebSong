import * as Tone from "tone";
//create a synth and connect it to the main output (your speakers)
const synth = new Tone.Synth().toDestination();
var note = document.querySelector("#note").value;
function updateInput() {
    document.getElementById('note').value = 'updatedInput';
}

const now = Tone.now();
document.querySelector("#play").addEventListener("click", async function () {
        await Tone.start();
        // trigger the attack immediately
        synth.triggerAttack(note, now);
        // for (let i = 0; i < 10; i++) {
        //     //runs 10 sounds
        //     synth.triggerAttackRelease(note, "8n", now + i * 0.5);
        //}
    });
document.querySelector("#stop").addEventListener("click", async function () {
        synth.triggerRelease(now); 
    })
document.querySelector("#play2").addEventListener("click", async function () {
        await Tone.start();
        synth.triggerAttack("E4", now);
})

document.querySelector("#update").addEventListener("click", () => {
    note = document.querySelector("#note").value;
})


// grab the map
let csvMap;

window.addEventListener("csv-map-ready", (event) => {
  csvMap = event.detail;
});

//make a paramater based on the row 1 protocall
document.querySelector("#playCSV").addEventListener("click", async function () {
    if (!csvMap) {
        console.error("CSV map is not ready yet.");
        return;
    }
    const protocol = csvMap.get("1")?.Protocol; // get the protocol of row 1
    if (protocol === "TCP") {
        await Tone.start();
        synth.triggerAttack("C1", now);
    } else {
        await Tone.start();
        synth.triggerAttack("F#6", now);
    }
});

