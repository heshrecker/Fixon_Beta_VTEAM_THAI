import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDhM6WD2Ootim7WXpDEmcM11Pj97e_CUJQ",
    authDomain: "fix-on--00001-beta.firebaseapp.com",
    databaseURL: "https://fix-on--00001-beta-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "fix-on--00001-beta",
    storageBucket: "fix-on--00001-beta.firebasestorage.app",
    messagingSenderId: "835826306028",
    appId: "1:835826306028:web:f8ac9d8dab73a9b47d4ec9"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const meterRef = ref(db, "meter_00001");

const ids = [
    "power","energy","freq",
    "vR","vY","vB",
    "h1R","h1Y","h1B",
    "h2R","h2Y","h2B"
];

ids.forEach(id=>{
    document.getElementById(id).style.transition=".3s";
});

onValue(meterRef,(snapshot)=>{

    if(!snapshot.exists()) return;

    const d = snapshot.val();

    animate("power",Number(d.metrics.power_W).toFixed(0));

    animate("energy",Number(d.metrics.energy_kWh).toFixed(3));

    animate("freq",Number(d.metrics.frequency_Hz).toFixed(2));

    animate("vR",Number(d.voltage.R).toFixed(1));
    animate("vY",Number(d.voltage.Y).toFixed(1));
    animate("vB",Number(d.voltage.B).toFixed(1));

    animate("h1R",Number(d.heater1.current_R).toFixed(2));
    animate("h1Y",Number(d.heater1.current_Y).toFixed(2));
    animate("h1B",Number(d.heater1.current_B).toFixed(2));

    animate("h2R",Number(d.heater2.current_R).toFixed(2));
    animate("h2Y",Number(d.heater2.current_Y).toFixed(2));
    animate("h2B",Number(d.heater2.current_B).toFixed(2));

    const boiler=document.getElementById("boiler");

    boiler.innerHTML=d.metrics.boiler_status;

    if(d.metrics.boiler_status==="ON")
    {
        boiler.style.color="#00ff88";
        boiler.style.textShadow="0 0 20px #00ff88";
    }
    else
    {
        boiler.style.color="#ff4d4d";
        boiler.style.textShadow="0 0 20px #ff4d4d";
    }

    flash();

});

function animate(id,value){

    const el=document.getElementById(id);

    if(el.innerHTML!=value){

        el.style.transform="scale(1.18)";
        el.style.color="#00e5ff";

        setTimeout(()=>{

            el.style.transform="scale(1)";
            el.style.color="";

        },250);

    }

    el.innerHTML=value;

}

function flash(){

    document.body.animate([
        {filter:"brightness(1)"},
        {filter:"brightness(1.02)"},
        {filter:"brightness(1)"}
    ],{
        duration:300
    });

}