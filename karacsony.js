const fenyek = document.querySelector(".fenyek");

const izzok = [
    [74.4, 10.8],
    [74, 20],
    [71.5, 23.8],
    [79.2, 26.6],
    [75.7, 30.5],
    [70, 32.5],
    [65.6, 37.2],
    [71.4, 39],
    [78.3, 37.2],
    [82.4, 34.3],
    [81.7, 43.9],
    [76, 47.2],
    [69.4, 49.8],
    [63.6, 52.3],
    [68.9, 54.2],
    [75.1, 58.2],
    [81.7, 60.2],
    [86.4, 57.4],
    [85.3, 64.7],
    [79.8, 67.6],
    [72.7, 70.7],
    [65.9, 71],
    [60.2, 69.2],
    [61, 77.3],
    [66.8, 74.4],
    [78.2, 76.4],
    [84.5, 76.3],
    [90.2, 77]
];

for(const [x, y] of izzok) {

    const feny = document.createElement("i");

    feny.style.left = x + "%";
    feny.style.top = y + "%";

    feny.style.animationDelay = -Math.random() * 3 + "s";

    fenyek.append(feny);
}

const ajandek = document.querySelector("#ajandek");
const level = document.querySelector("#level");

const kevesMozgas = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

ajandek.addEventListener("click", () => {
    ajandek.disabled = true;

    document.body.classList.add("unnep");

    for(const feny of fenyek.children){
        feny.style.animationDelay = Math.random() * 0.25 + "s";
    }

    setTimeout(() => {
        ajandek.disabled = false;

        level.showModal();

        level.scrollTop = 0;
        
    }, kevesMozgas.matches ? 0 : 680);
});

document.querySelector("#bezar").onclick = () => {
    level.close();
};

level.addEventListener("click", (esemeny) => {
    const keret = level.getBoundingClientRect();

    const x = esemeny.clientX;
    const y = esemeny.clientY;

    if(
        x < keret.left ||
        x > keret.right ||
        y < keret.top ||
        y > keret.bottom


    ){

        level.close();

    }
});

level.addEventListener("close", () => {

    document.body.classList.remove("unnep");

    for(const feny of fenyek.children) {
        feny.style.animationDelay = -Math.random() * 3 + "s";
    }

    ajandek.focus({
        preventScroll: true
    });
});

const vaszon = document.querySelector("#hoeses");
const ecset = vaszon.getContext("2d");

const hoGomb = document.querySelector("#ho");

let pelyehek = [];

let szelesseg;
let magassag;
let kepkocka;
let elozoIdo;

let havazik = !kevesMozgas.matches;

function meretezes(){

    const arany = Math.min(window.devicePixelRatio || 1, 2);

    szelesseg = vaszon.clientWidth;
    magassag = vaszon.clientHeight;

    vaszon.width = szelesseg * arany;
    vaszon.height = magassag * arany;

    ecset.scale(arany, arany);

    const darab = Math.min(
        210, Math.round(szelesseg * magassag / 6400) + 32
    );

    pelyehek = Array.from({length: darab}, () => ({

        x: Math.random() * szelesseg,

        y: Math.random() * magassag,

        sugar: 0.5 + Math.random() ** 2 * 2.2,

        fazis: Math.random() * Math.PI * 2
    }));

    function hoeses(ido){
        (ido - elozoIdo) / 1000,
        0.05
    };

    elozoIdo = ido;

    ecset.clearRect(
        0, 0, szelesseg, magassag
    );

    ecset.fillStyle = "white";

    for(const p of pelyehek){

        p.y += (13 + p.sugar * 12) * eltelt;

        p.x += Math.sin(
            ido / 1500 + p.fazis
        ) * 11 * eltelt;

        if(p.y > magassag + 4){

            p.y = -4;

            p.x = Math.random() * szelesseg;
        }

        ecset.globalAlpha = 0.5 + 0.28 *
            Math.sin(ido / 900 + p.fazis);

            ecset.beginPath();

            ecset.arc(
                p.x,
                p.y,
                p.sugar,
                0,
                Math.PI * 2
            );

            ecset.fill();
    }

    kepkocka = requestAnimationFrame(hoeses);
}

function hoKapcsolo(){

    hoGomb.setAttribute("aria-pressed", havazik);

    hoGomb.title = havazik
        ? "Hóesés kikapcsolása"
        : "Hóesés bekapcsolása";

        cancelAnimationFrame(kepkocka);

        ecset.clearRect(
            0,
            0,
            szelesseg,
            magassag
        );

        if(havazik){

            elozoIdo = performance.now();

            kepkocka = requestAnimationFrame(hoeses);
        }
}

hoGomb.onclick = () => {

    havazik = !havazik;

    hoKapcsolo();
};

window.addEventListener("resize", meretezes);

meretezes();
hoKapcsolo();

const dallam = [
    [67, 1.5], [69, 0.5], [67, 1], [64, 3],
    [67, 1.5], [69, 0.5], [67, 1], [64, 3],

    [74, 2], [74, 1], [71, 3],
    [72, 2], [72, 1], [67, 3],

    [69, 2], [69, 1], [72, 1.5],
    [71, 0.5], [69, 1], [67, 1.5],
    [69, 0.5], [67, 1], [64, 3],

    [69, 2], [69, 1], [72, 1.5],
    [71, 0.5], [69, 1], [67, 1.5],
    [69, 0.5], [67, 1], [64, 3],

    [74, 2], [74, 1], [77, 1.5],
    [74, 0.5], [71, 1], [72, 3], [76, 3],

    [72, 1.5], [67, 0.5], [64, 1],
    [67, 1.5], [65, 0.5], [62, 1], [60, 6]
];


const zeneGomb = document.querySelector("#zene");

let zene;
let ismetles;

function csillingel(frekvencia, kezdes, hangero){
    
    const hang = zene.createOscillator();

    const erosito = zene.createGain();

    hang.frequency.value = frekvencia;

    erosito.gain.setValueAtTime(0, kezdes);

    erosito.gain.linearRampToValueAtTime(
        hangero, kezdes + 0.025
    );

    erosito.gain.exponentialRampToValueAtTime(
        0.0001, kezdes + 2.6
    );

    hang.connect(erosito).connect(zene.destination);

    hang.start(kezdes);

    hang.stop(kezdes + 2.7);
}

function lejatszas(){

    let ido = zene.currentTime + 0.06;

    for(const [hang, hossz] of dallam){
        const frekvencia = 440 * 2 ** ((hang - 69) / 12);

        csillingel(frekvencia, ido, 0.12);

        csillingel(frekvencia * 2.003, ido, 0.028);

        ido += hossz * 0.55;
    }

    ismetles = setTimeout(
        lejatszas, (ido - zene.currentTime + 1) * 1000
    );
}

zeneGomb.onclick = () => {

    if(zene){
        clearTimeout(ismetles);

        zene.close();

        zene = null;
    }

    else{
        zene = new AudioContext();

        zene.resume();

        lejatszas();
    }

    zeneGomb.setAttribute("aria-pressed", Boolean(zene));

    zeneGomb.title = zene ? "Zene kikapcsolása" : "Zene bekapcsolása";
};