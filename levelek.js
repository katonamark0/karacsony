(() => {

    

    const elem = id => document.getElementById(id);

    const ablak = elem("level");
    const jelszo = elem("jelszo");
    const nyitas = elem("nyitas");
    const hiba = elem("hiba");
    const privat = elem("privatSzoveg");

    const cimek = {
        csalad: "megszolitas",
        zar: "titkosCim",
        sari: "szerelmem"
    };

    let keres = 0;


    

    function lathatosag(mutat) {

        jelszo.type = mutat ? "text" : "password";

        elem("mutat").setAttribute(
            "aria-pressed",
            String(mutat)
        );

        elem("mutat").setAttribute(
            "aria-label",
            mutat
                ? "Jelszó elrejtése"
                : "Jelszó megjelenítése"
        );

    }


    

    function valt(nev) {

        keres++;

        privat.textContent = "";

        jelszo.value = "";

        lathatosag(false);

        hiba.textContent = "";

        nyitas.disabled = false;

        nyitas.textContent = "Levél megnyitása";


        

        for (const id of Object.keys(cimek)) {

            elem(id).hidden = id !== nev;

        }


       

        elem("vissza").hidden = nev === "csalad";

        ablak.setAttribute(
            "aria-labelledby",
            cimek[nev]
        );

        ablak.scrollTop = 0;


        if (ablak.open) {

            const cel = {
                csalad: "csakNeked",
                zar: "jelszo",
                sari: "szerelmem"
            };

            elem(cel[nev]).focus({
                preventScroll: nev !== "csalad"
            });

        }

    }


    

    elem("csakNeked").onclick = () => {

        valt("zar");

    };


   

    elem("vissza").onclick = () => {

        valt("csalad");

    };


   

    elem("mutat").onclick = () => {

        lathatosag(jelszo.type === "password");

    };


    

    ablak.addEventListener("close", () => {

        valt("csalad");

    });


   

    window.addEventListener("pagehide", () => {

        if (ablak.open) {

            ablak.close();

        }

        valt("csalad");

    });


    

    jelszo.oninput = () => {

        hiba.textContent = "";

    };


    

    function bajtok(szoveg) {

        return Uint8Array.from(
            atob(szoveg),
            karakter => karakter.charCodeAt(0)
        );

    }


    

    elem("feloldas").onsubmit = async esemeny => {

        esemeny.preventDefault();

        if (nyitas.disabled || !ablak.open) {
            return;
        }


       

        if (!window.crypto?.subtle) {

            hiba.textContent =
                "Használj modern böngészőt vagy HTTPS kapcsolatot!";

            return;

        }


        

        if (!window.titkosLevel) {

            hiba.textContent =
                "A levél adatai hiányoznak!";

            return;

        }


        const azon = ++keres;

        nyitas.disabled = true;

        nyitas.textContent = "Megnyitás...";

        hiba.textContent = "";

        const adat = window.titkosLevel;


        try {

            
            const alap = await crypto.subtle.importKey(

                "raw",

                new TextEncoder().encode(
                    jelszo.value.normalize("NFC")
                ),

                "PBKDF2",

                false,

                ["deriveKey"]

            );


            

            const kulcs = await crypto.subtle.deriveKey(

                {
                    name: "PBKDF2",

                    salt: bajtok(adat.so),

                    iterations: 600000,

                    hash: "SHA-256"
                },

                alap,

                {
                    name: "AES-GCM",

                    length: 256
                },

                false,

                ["decrypt"]

            );


            

            const tartalom = await crypto.subtle.decrypt(

                {
                    name: "AES-GCM",

                    iv: bajtok(adat.iv)
                },

                kulcs,

                bajtok(adat.level)

            );


            

            if (azon !== keres || !ablak.open) {
                return;
            }


            

            valt("sari");

            privat.textContent =
                new TextDecoder().decode(tartalom);

        }

        catch {

            

            if (azon !== keres || !ablak.open) {
                return;
            }

            hiba.textContent =
                "Hibás jelszó! Próbáld újra!";

            jelszo.value = "";

            jelszo.focus();

        }

        finally {

            if (azon === keres) {

                nyitas.disabled = false;

                nyitas.textContent = "Levél megnyitása";

            }

        }

    };

})();