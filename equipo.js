document.addEventListener("DOMContentLoaded", () => {
    // ==========================================
    // 1. MENÚ DESPLEGABLE CON CLASE .show
    // ==========================================
    const dropdowns = [
        { btn: document.getElementById("btn-equipos"), menu: document.getElementById("menu-equipos") },
        { btn: document.getElementById("btn-fase-final"), menu: document.getElementById("menu-fase-final") }
    ];

    dropdowns.forEach(({ btn, menu }) => {
        if (btn && menu) {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                menu.classList.toggle("show");
            });
            document.addEventListener("click", (e) => {
                if (!btn.contains(e.target) && !menu.contains(e.target)) {
                    menu.classList.remove("show");
                }
            });
        }
    });

   // ==========================================
    // 2. PARÁMETROS URL Y LISTA DE EQUIPOS
    // ==========================================
    const parametros = new URLSearchParams(window.location.search);
    const equipoId = parseInt(parametros.get('id'));

     const equipos = [
        { id: 1,    nombre: "7 Mares",                  logo: "assets/logos/7_Mares.png",               pj: 13, g: 7, e: 1, p: 5,  pts: 23,     gf: 41, gc: 22, pe: 1, dg: "+19" },
        { id: 9,    nombre: "Carnicería Villalobos",    logo: "assets/logos/villalobos.png",            pj: 13, g: 4, e: 6, p: 3,  pts: 21,     gf: 28, gc: 26, pe: 3, dg: "+2"  },
        { id: 12,   nombre: "Chuper Amigos",            logo: "assets/logos/chuperamigos.png",          pj: 13, g: 5, e: 1, p: 7,  pts: 16,     gf: 31, gc: 33, pe: 0, dg: "-2" },
        { id: 4,    nombre: "Cruz Azul Mezquitán",      logo: "assets/logos/Cruz_Azul_mezquitan.png",   pj: 13, g: 8, e: 2, p: 3,  pts: 28,     gf: 33, gc: 24, pe: 2, dg: "+9"},
        { id: 6,    nombre: "Diablos Gordos",           logo: "assets/logos/Diablos_Gordos.png",        pj: 13, g: 8, e: 2, p: 3,  pts: 27,     gf: 38, gc: 23, pe: 1, dg: "+15" },
        { id: 0,    nombre: "Furia Roja",               logo: "assets/logos/Furia_Roja.png",            pj: 13, g: 6, e: 1, p: 6,  pts: 19,     gf: 32, gc: 29, pe: 0, dg: "+3" },
        { id: 10,   nombre: "Gordos Belicones",         logo: "assets/logos/belicones.png",             pj: 13, g: 6, e: 2, p: 5,  pts: 20,     gf: 41, gc: 31, pe: 0, dg: "+10" },
        { id: 13,   nombre: "Jalisco FC",               logo: "assets/logos/jalisco_FC.png",            pj: 13, g: 0, e: 0, p: 13, pts: 0,      gf: 0,  gc: 65, pe: 0, dg: "-65"},
        { id: 11,   nombre: "JR Transmisiones",         logo: "assets/logos/JR Transmisiones.png",      pj: 13, g: 8, e: 2, p: 3,  pts: 27,     gf: 40, gc: 20, pe: 1, dg: "+20" },
        { id: 5,    nombre: "Pansa Brava",              logo: "assets/logos/Pansa_Brava.png",           pj: 13, g: 10,e: 1, p: 2,  pts: 31,     gf: 44, gc: 17, pe: 0, dg: "+27"},
        { id: 7,    nombre: "Rayados FC",               logo: "assets/logos/Rayados.png",               pj: 13, g: 3, e: 2, p: 8,  pts: 12,     gf: 24, gc: 45, pe: 1, dg: "-21"},
        { id: 3,    nombre: "Robles FC",                logo: "assets/logos/Robles.png",                pj: 13, g: 4, e: 3, p: 6,  pts: 16,     gf: 28, gc: 30, pe: 1, dg: "-2" },
        { id: 2,    nombre: "Titanes L.A.",             logo: "assets/logos/Titanes.png",               pj: 13, g: 3, e: 4, p: 6,  pts: 15,     gf: 20, gc: 24, pe: 2, dg: "'4" },
        { id: 8,    nombre: "Tortilleros FC",           logo: "assets/logos/Tortilleros.png",           pj: 13, g: 4, e: 1, p: 8,  pts: 14,     gf: 20, gc: 31, pe: 1, dg: "-11" }
    ];

    const clasificacion = [...equipos].sort((a, b) => {
        if (b.pts !== a.pts) return b.pts - a.pts;
        const difA = parseInt(a.dg);
        const difB = parseInt(b.dg);
        if (difB !== difA) return difB - difA;
        return b.gf - a.gf;
    });

    // ==========================================
    // 3. BASE DE DATOS LOCAL POR EQUIPO
    // ==========================================
    const detallesPorEquipo = {
        "0": { // Furia Roja
            plantilla: [
                { num: 184, pos: "27 años", nombre: "Antonio Joel Saldaña Martinez",        cat: "3", amarilla: "-", roja: "-" },
                { num: 171, pos: "37 años", nombre: "Carlos Alberto Ortega Corona",         cat: "9", amarilla: "-", roja: "-" },
                { num: 179, pos: "30 años", nombre: "Carlos Alonso Aguilar Yañez",          cat: "3", amarilla: "-", roja: "-" },
                { num: 172, pos: "25 años", nombre: "Edgar Rigoberto Estrada Llamas",       cat: "9", amarilla: "-", roja: "-" },
                { num: 173, pos: "29 años", nombre: "Francisco Javier Saldaña Martínez",    cat: "5", amarilla: "-", roja: "-" },
                { num: 183, pos: "43 años", nombre: "Gustavo Padilla Rodríguez",            cat: "3", amarilla: "-", roja: "-" },
                { num: 175, pos: "28 años", nombre: "Horacio García Preciado",              cat: "7", amarilla: "-", roja: "-" },
                { num: 176, pos: "45 años", nombre: "Israel Villaseñor Ceballos",           cat: "10",amarilla: "-", roja: "-" },
                { num: 177, pos: "37 años", nombre: "Jhonatan Amaury Estrada Llamas",       cat: "10",amarilla: "-", roja: "-" },
                { num: 182, pos: "24 años", nombre: "José de Jesús Lázaro González",        cat: "9", amarilla: "2", roja: "-" },
                { num: 178, pos: "33 años", nombre: "José Guadalupe Chairez Colmenares",    cat: "8", amarilla: "-", roja: "-" },
                { num: 174, pos: "50 años", nombre: "José Leonel Llamas González",          cat: "7", amarilla: "-", roja: "-" },
                { num: 180, pos: "44 años", nombre: "Juan Carlos Nuñez Vazquez",            cat: "9", amarilla: "-", roja: "-" },
                { num: 187, pos: "44 años", nombre: "Mauricio Ramón Enríquez Rodríguez",    cat: "2", amarilla: "-", roja: "-" },
                { num: 188, pos: "32 años", nombre: "Miguel Ángel Luna Glombitza",          cat: "5", amarilla: "-", roja: "-" },
                { num: 181, pos: "30 años", nombre: "Oscar Eduardo Diaz Muñoz",             cat: "6", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [
                { cargo: "Equipero", nombre: "Jhonatan Amaury Estrada Llamas" }
            ],
            calendario: [
                { j: "J1", fecha: "Mar 08/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/Tortilleros.png",          res: "2 (3) - (1) 2",   visita: "assets/logos/Furia_Roja.png" },
                { j: "J2", fecha: "Mie 16/Sep/2026", hora: "19:40 Hrs", local: "assets/logos/Furia_Roja.png",           res: "8 - 2",           visita: "assets/logos/Rayados.png" },
                { j: "J3", fecha: "Mar 22/Sep/2026", hora: "19:40 Hrs", local: "assets/logos/Furia_Roja.png",           res: "0 - 5",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J4", fecha: "Mar 06/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/Diablos_Gordos.png",       res: "1 - 0",           visita: "assets/logos/Furia_Roja.png" },
                { j: "J5", fecha: "Mar 13/Oct/2026", hora: "23:10 Hrs", local: "assets/logos/Furia_Roja.png",           res: "5 - 0",           visita: "assets/logos/jalisco_FC.png" },
                { j: "J6", fecha: "Mar 20/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/Titanes.png",              res: "1 - 2",           visita: "assets/logos/Furia_Roja.png" },
                { j: "J7", fecha: "Lun 26/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/Furia_Roja.png",           res: "2 - 0",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J8", fecha: "Lun 02/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Robles.png",               res: "3 - 1",           visita: "assets/logos/Furia_Roja.png" },
                { j: "J9", fecha: "Lun 09/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",  res: "2 - 4 ",          visita: "assets/logos/Furia_Roja.png" },
                { j: "J10",fecha: "Lun 16/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Furia_Roja.png",           res: "1 - 6 ",          visita: "assets/logos/7_Mares.png" },
                { j: "J11",fecha: "Mar 24/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/villalobos.png",           res: "4 - 2",           visita: "assets/logos/Furia_Roja.png" },
                { j: "J12",fecha: "Lun 30/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/Furia_Roja.png",           res: "1 - 2",           visita: "assets/logos/chuperamigos.png" },
                { j: "J13",fecha: "Lun 07/Dic/2026", hora: "22:10 Hrs", local: "assets/logos/belicones.png",            res: "1 - 4",           visita: "assets/logos/Furia_Roja.png" }
            ]
        },
        "1": { // 7 Mares
            plantilla: [
                { num: 108, pos: "33 años", nombre: "Abel Alejandro Aguilar Andrade",           cat: "9", amarilla: "1", roja: "-" },
                { num: 92,  pos: "25 años", nombre: "Carlos Daniel Jiménez Camacho",            cat: "10", amarilla: "-", roja: "-" },
                { num: 106, pos: "38 años", nombre: "Carlos Iván Jiménez Ruiz",                 cat: "7", amarilla: "-", roja: "-" },
                { num: 103, pos: "39 años", nombre: "César Daniel Aguilar García",              cat: "8", amarilla: "-", roja: "-" },
                { num: 93,  pos: "28 años", nombre: "Diego Adolfo Raudales Peñaloza",           cat: "5", amarilla: "-", roja: "-" },
                { num: 98,  pos: "27 años", nombre: "Diego Iván Mejía Vizcarra",                cat: "5", amarilla: "-", roja: "-" },
                { num: 101, pos: "41 años", nombre: "Ernesto Iván Herrera Ibarra",              cat: "8", amarilla: "-", roja: "-" },
                { num: 100, pos: "42 años", nombre: "Hector Alonso García Magaña",              cat: "9", amarilla: "-", roja: "-" },
                { num: 102, pos: "25 años", nombre: "Joel Rafael Sanchez Gomez",                cat: "3", amarilla: "-", roja: "-" },
                { num: 91,  pos: "36 años", nombre: "José Alberto Garay Díaz",                  cat: "9", amarilla: "-", roja: "-" },
                { num: 104, pos: "25 años", nombre: "Leopoldo de Jesús De la Torre Rodríguez",  cat: "10", amarilla: "-", roja: "-" },
                { num: 107, pos: "39 años", nombre: "Oscar Iván Campos Mejía",                  cat: "9", amarilla: "-", roja: "-" },
                { num: 99,  pos: "31 años", nombre: "Oswaldo Daniel Landeros Bartolo",          cat: "8", amarilla: "2", roja: "-" },
                { num: 96,  pos: "29 años", nombre: "Pedro Alberto Perez Amezquita",            cat: "7", amarilla: "-", roja: "-" },
                { num: 244, pos: "29 años", nombre: "Rubén Alberto Salcedo Ortega",             cat: "2", amarilla: "-", roja: "-" },
                { num: 94,  pos: "41 años", nombre: "Rubén Castillo Elías",                     cat: "6", amarilla: "-", roja: "-" },
                { num: 95,  pos: "28 años", nombre: "Ulises Posadas Mejia",                     cat: "9", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [
                { cargo: "Equipero", nombre: "César Daniel Aguilar García" }
            ],
            calendario: [
                { j: "J1",  fecha: "Lun 07/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/belicones.png",               res: "3 - 2",           visita: "assets/logos/7_Mares.png" },
                { j: "J2",  fecha: "Lun 28/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/7_Mares.png",                 res: "3 - 4",           visita: "assets/logos/Tortilleros.png" },
                { j: "J3",  fecha: "Mar 22/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/Rayados.png",                 res: "3 - 1",           visita: "assets/logos/7_Mares.png" },
                { j: "J4",  fecha: "Lun 05/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/7_Mares.png",                 res: "4 - 2",           visita: "assets/logos/JR Transmisiones.png"},
                { j: "J5",  fecha: "Lun 12/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/7_Mares.png",                 res: "6 - 3",           visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J6",  fecha: "Mar 20/Oct/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",              res: "0 - 5",           visita: "assets/logos/7_Mares.png" },
                { j: "J8",  fecha: "Mar 03/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/Pansa_Brava.png",             res: "2 (2) - (3) 2",   visita: "assets/logos/7_Mares.png" },
                { j: "J10", fecha: "Lun 16/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Furia_Roja.png",              res: "1 - 6",           visita: "assets/logos/7_Mares.png" },
                { j: "J11", fecha: "Lun 23/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",     res: "1 - 4 ",          visita: "assets/logos/7_Mares.png" },
                { j: "J12", fecha: "Lun 30/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/7_Mares.png",                 res: "1 - 2",           visita: "assets/logos/villalobos.png" },
                { j: "J13", fecha: "Lun 07/Dic/2026", hora: "21:10 Hrs", local: "assets/logos/chuperamigos.png",            res: "1 - 2",           visita: "assets/logos/7_Mares.png" }
            ]
        },
        "2": { // Titanes L.A.
            plantilla: [
                { num: 68, pos: "35 años", nombre: "Abisai Villalobos",                 cat: "8", amarilla: "-", roja: "-" },
                { num: 56, pos: "32 años", nombre: "Alejandro Muñiz Pelayo",            cat: "8", amarilla: "-", roja: "-" },
                { num: 63, pos: "31 años", nombre: "Alexis Jovani Mancilla Castillo",   cat: "6", amarilla: "-", roja: "-" },
                { num: 66, pos: "28 años", nombre: "Cesar Michel Acevedo",              cat: "8", amarilla: "-", roja: "-" },
                { num: 58, pos: "27 años", nombre: "Eddie Gomez García",                cat: "10", amarilla: "1", roja: "-" },
                { num: 59, pos: "38 años", nombre: "Gerardo Sandoval Perez",            cat: "9", amarilla: "-", roja: "-" },
                { num: 61, pos: "33 años", nombre: "Gerson Villa Martínez",             cat: "9", amarilla: "-", roja: "-" },
                { num: 69, pos: "39 años", nombre: "Humberto Leonel Zamora Bucio",      cat: "6", amarilla: "-", roja: "-" },
                { num: 243,pos: "20 años", nombre: "Leonardo Esau Rios Miranda",        cat: "5", amarilla: "-", roja: "-" },
                { num: 71, pos: "16 años", nombre: "Luciano Michel Bucio",              cat: "7", amarilla: "-", roja: "-" },
                { num: 72, pos: "37 años", nombre: "Luis Alberto Sandoval Estrella",    cat: "10", amarilla: "-", roja: "-" },
                { num: 62, pos: "35 años", nombre: "Luis Alfredo García Ortíz",         cat: "9", amarilla: "-", roja: "-" },
                { num: 239,pos: "31 años", nombre: "Marlon Alexis Galindo",             cat: "6", amarilla: "-", roja: "-" },
                { num: 55, pos: "33 años", nombre: "Miguel Angel Garcia Diaz",          cat: "7", amarilla: "-", roja: "-" },
                { num: 67, pos: "33 años", nombre: "Omar Armando Reyes Bucio",          cat: "9", amarilla: "-", roja: "-" },
                { num: 64, pos: "25 años", nombre: "Rogelio Jose Gutierrez Perez",      cat: "8", amarilla: "-", roja: "-" },
                { num: 57, pos: "41 años", nombre: "Victor Alfonso Corona Mendez",      cat: "9", amarilla: "-", roja: "-" },
                { num: 60, pos: "25 años", nombre: "Victor Bonal Vidrio",               cat: "4", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "Leonardo Esau Rios Miranda" }],
            calendario: [
                { j: "J1", fecha: "Lun 07/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/Titanes.png",              res: "1 (10) - (9) 1",  visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J2", fecha: "Lun 14/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/jalisco_FC.png",           res: "0 - 5",           visita: "assets/logos/Titanes.png" },
                { j: "J3", fecha: "Lun 21/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",  res: "1 - 0",           visita: "assets/logos/Titanes.png" },
                { j: "J4", fecha: "Lun 05/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/Titanes.png",              res: "0 - 5",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J5", fecha: "Mar 13/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Robles.png",               res: "3 (4) - (3) 3",   visita: "assets/logos/Titanes.png" },
                { j: "J6", fecha: "Mar 20/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/Titanes.png",              res: "1 - 2",           visita: "assets/logos/Furia_Roja.png" },
                { j: "J7", fecha: "Mar 27/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/7_Mares.png",              res: "  ",              visita: "assets/logos/Titanes.png" },
                { j: "J8", fecha: "Mar 03/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/Titanes.png",              res: "5 - 0",           visita: "assets/logos/villalobos.png" },
                { j: "J9", fecha: "Mar 10/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/chuperamigos.png",         res: "0 (1) - (2) 0",   visita: "assets/logos/Titanes.png" },
                { j: "J10",fecha: "Lun 16/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/belicones.png",            res: "5 - 0",           visita: "assets/logos/Titanes.png" },
                { j: "J11",fecha: "Mar 24/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Titanes.png",              res: "3 - 1",           visita: "assets/logos/Tortilleros.png" },
                { j: "J12",fecha: "Mar 01/Dic/2026", hora: "21:10 Hrs", local: "assets/logos/Rayados.png",              res: "2(4) - (3) 2",    visita: "assets/logos/Titanes.png" },
                { j: "J13",fecha: "Mar 08/Dic/2026", hora: "21:10 Hrs", local: "assets/logos/Titanes.png",              res: "0 - 4",           visita: "assets/logos/JR Transmisiones.png" }
            ]
        },
        "3": { // Robles FC
            plantilla: [
                { num: 143, pos: "21 años", nombre: "Alexis de la Torre",           cat: "8", amarilla: "-", roja: "-" },
                { num: 135, pos: "20 años", nombre: "Carlos Alexis Delgadillo",     cat: "5", amarilla: "-", roja: "-" },
                { num: 147, pos: "27 años", nombre: "Eduardo Reyes",                cat: "6", amarilla: "-", roja: "-" },
                { num: 140, pos: "23 años", nombre: "Eloy López Rivera",            cat: "6", amarilla: "-", roja: "-" },
                { num: 138, pos: "32 años", nombre: "Elvis Martínez",               cat: "6", amarilla: "-", roja: "-" },
                { num: 145, pos: "28 años", nombre: "Iván Suarez",                  cat: "9", amarilla: "-", roja: "-" },
                { num: 148, pos: "30 años", nombre: "Jesus Jaime Arechiga",         cat: "8", amarilla: "-", roja: "-" },
                { num: 133, pos: "28 años", nombre: "Jorge Luis Delgado Palacios",  cat: "8", amarilla: "-", roja: "-" },
                { num: 134, pos: "27 años", nombre: "Jose Armando Muñoz Silva",     cat: "7", amarilla: "-", roja: "-" },
                { num: 141, pos: "22 años", nombre: "Jose Ignacio Ortega",          cat: "4", amarilla: "-", roja: "-" },
                { num: 144, pos: "25 años", nombre: "Jose Ramón Avalos",            cat: "9", amarilla: "1", roja: "-" },
                { num: 142, pos: "25 años", nombre: "Leonardo Raul Esparza",        cat: "8", amarilla: "-", roja: "-" },
                { num: 146, pos: "29 años", nombre: "Manuel Ezequiel Macías",       cat: "6", amarilla: "-", roja: "-" },
                { num: 137, pos: "28 años", nombre: "Martín Rosas Jimenez",         cat: "6", amarilla: "-", roja: "-" },
                { num: 149, pos: "45 años", nombre: "Noe Andrey Juarez Diaz",       cat: "10", amarilla: "-", roja: "-" },
                { num: 150, pos: "20 años", nombre: "Pablo Martín Ramírez",         cat: "9", amarilla: "-", roja: "-" },
                { num: 139, pos: "34 años", nombre: "Paulo Eduardo Cisneros",       cat: "8", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "Paulo Eduardo Cisnero" }],
            calendario: [
                { j: "J1", fecha: "Mar 08/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/Robles.png",               res: "4 - 2",           visita: "assets/logos/Rayados.png" },
                { j: "J2", fecha: "Lun 28/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/JR Transmisiones.png",     res: "0 - 0",           visita: "assets/logos/Robles.png" },
                { j: "J3", fecha: "Mar 22/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/Robles.png",               res: "1 - 4",           visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J4", fecha: "Mar 06/Oct/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",           res: "0 - 5",           visita: "assets/logos/Robles.png" },
                { j: "J5", fecha: "Mar 13/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Robles.png",               res: "3 (4) - (3) 3",   visita: "assets/logos/Titanes.png" },
                { j: "J6", fecha: "Lun 19/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Pansa_Brava.png",          res: "2 - 1",           visita: "assets/logos/Robles.png" },
                { j: "J7", fecha: "Mar 27/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",  res: "2 - 1",           visita: "assets/logos/Robles.png" },
                { j: "J8", fecha: "Lun 02/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Robles.png",               res: "3 - 1",           visita: "assets/logos/Furia_Roja.png" },
                { j: "J9", fecha: "Lun 09/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/7_Mares.png",              res: "5 - 0 ",          visita: "assets/logos/Robles.png" },
                { j: "J10",fecha: "Mar 17/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Robles.png",               res: "1 (5) - (6) 1",   visita: "assets/logos/villalobos.png" },
                { j: "J11",fecha: "Mar 24/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/chuperamigos.png",         res: "5 - 4",           visita: "assets/logos/Robles.png" },
                { j: "J12",fecha: "Mar 01/Dic/2026", hora: "22:10 Hrs", local: "assets/logos/Robles.png",               res: "2 - 3",           visita: "assets/logos/belicones.png" },
                { j: "J13",fecha: "Lun 07/Dic/2026", hora: "20:10 Hrs", local: "assets/logos/Tortilleros.png",          res: "2 - 3",           visita: "assets/logos/Robles.png" }
            ]
        },
        "4": { // Cruz Azul Mezquitán
            plantilla: [
                { num: 254, pos: "25 años", nombre: "Alexis Jovani Perez Perez",            cat: "8", amarilla: "-", roja: "-" },
                { num: 253, pos: "31 años", nombre: "Alvaro Vázquez Guzmán",                cat: "1", amarilla: "-", roja: "-" },
                { num: 234, pos: "21 años", nombre: "Christian Antonio Rodríguez Gabriel",  cat: "8", amarilla: "-", roja: "-" },
                { num: 235, pos: "41 años", nombre: "Christian Rey Rodríguez Contreras",    cat: "10", amarilla: "-", roja: "-" },
                { num: 229, pos: "26 años", nombre: "Emmanuel Gomez H",                     cat: "5", amarilla: "-", roja: "-" },
                { num: 257, pos: "21 años", nombre: "Erick Oswaldo Perez Hernandez",        cat: "6", amarilla: "-", roja: "-" },
                { num: 231, pos: "37 años", nombre: "Ernesto Soltero Aguilar",              cat: "6", amarilla: "-", roja: "-" },
                { num: 249, pos: "24 años", nombre: "Francisco Javier Llamas Medina",       cat: "10", amarilla: "-", roja: "-" },
                { num: 233, pos: "48 años", nombre: "Jose Alfredo Gomez Camberos",          cat: "6", amarilla: "-", roja: "-" },
                { num: 255, pos: "43 años", nombre: "Jose de Jesus Estanislao Perez",       cat: "7", amarilla: "-", roja: "-" },
                { num: 258, pos: "23 años", nombre: "Kevin Gabriel García Olague",          cat: "7", amarilla: "1", roja: "-" },
                { num: 232, pos: "24 años", nombre: "Luis Fernando Guerrero Medina",        cat: "9", amarilla: "-", roja: "-" },
                { num: 230, pos: "35 años", nombre: "Marco Antonio López Bernal",           cat: "8", amarilla: "-", roja: "-" },
                { num: 252, pos: "28 años", nombre: "Marcos Alejandro Cárdenas Hernández",  cat: "10", amarilla: "-", roja: "-" },
                { num: 236, pos: "41 años", nombre: "Miguel Estanislao Perez",              cat: "7", amarilla: "-", roja: "-" },
                { num: 256, pos: "36 años", nombre: "Orlando Gómez Ambriz",                 cat: "7", amarilla: "1", roja: "-" },
                { num: 251, pos: "25 años", nombre: "Pedro Gabriel Perez Hernandez",        cat: "10", amarilla: "-", roja: "-" },
                { num: 250, pos: "41 años", nombre: "Ulises Medina A",                      cat: "8", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "Christian Rey Rodríguez Contreras" }],
            calendario: [
                { j: "J1",  fecha:   "Mie 23/Sep/2026", hora: "19:40 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",          res: "5 - 0",           visita: "assets/logos/jalisco_FC.png" },
                { j: "J2",  fecha:   "Lun 14/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/chuperamigos.png",                 res: "3 - 4",           visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J3",  fecha:   "Lun 21/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",          res: "1 - 0",           visita: "assets/logos/Titanes.png" },
                { j: "J4",  fecha:   "Lun 05/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/belicones.png",                    res: "2 (3) - (4) 2",   visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J5",  fecha:   "Lun 12/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",          res: "2 - 5",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J6",  fecha:   "Lun 19/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/Tortilleros.png",                  res: "1 - 2",           visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J7",  fecha:   "Mar 27/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",          res: "2 - 1",           visita: "assets/logos/Robles.png" },
                { j: "J8",  fecha:   "Mar 03/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Rayados.png",                      res: "0 - 5",           visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J9",  fecha:   "Lun 09/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",          res: "2 - 4",           visita: "assets/logos/Furia_Roja.png" },
                { j: "J10", fecha:   "Lun 16/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/JR Transmisiones.png",             res: "0 - 1",           visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J11", fecha:   "Lun 23/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",          res: "1 - 4",           visita: "assets/logos/7_Mares.png" },
                { j: "J12", fecha:   "Mar 01/Dic/2026", hora: "20:10 Hrs", local: "assets/logos/Diablos_Gordos.png",               res: "1 - 3",           visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J13", fecha:   "Mar 08/Dic/2026", hora: "21:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",          res: "3 (3) - (2) 3",   visita: "assets/logos/villalobos.png" }
            ]
        },
        "5": { // Pansa Brava
            plantilla: [
                { num: 268, pos: "27 años", nombre: "Armando Guadalupe Amézquita Barbarin",  cat: "10", amarilla: "-", roja: "-" },
                { num: 216, pos: "26 años", nombre: "Brayan Osvaldo Hernandez Ventura",      cat: "9", amarilla: "-", roja: "-" },
                { num: 210, pos: "30 años", nombre: "Cesar Lara Telles",                     cat: "10", amarilla: "1", roja: "-" },
                { num: 248, pos: "26 años", nombre: "David Omar Benitez Gomez",              cat: "6", amarilla: "-", roja: "-" },
                { num: 226, pos: "28 años", nombre: "Edgar Gerardo Salazar Madera",          cat: "10", amarilla: "-", roja: "-" },
                { num: 209, pos: "30 años", nombre: "Emmanuel Ventura Ramirez",              cat: "9", amarilla: "-", roja: "-" },
                { num: 217, pos: "44 años", nombre: "Francisco Javier Mondragon Valenzuela", cat: "6", amarilla: "-", roja: "-" },
                { num: 228, pos: "30 años", nombre: "Francisco Javier Verduzco Arechiga",    cat: "8", amarilla: "-", roja: "-" },
                { num: 215, pos: "28 años", nombre: "Issac Pelayo Santana",                  cat: "10", amarilla: "-", roja: "-" },
                { num: 211, pos: "26 años", nombre: "Jonatan Josue Ruiz Rosales",            cat: "9", amarilla: "1", roja: "-" },
                { num: 272, pos: "31 años", nombre: "Jonathan Antonio Lopez Santos",         cat: "9", amarilla: "-", roja: "-" },
                { num: 247, pos: "27 años", nombre: "Juan Carlos Gonzalez Paz",              cat: "2", amarilla: "1", roja: "-" },
                { num: 227, pos: "28 años", nombre: "Juan Carlos Rico Lopez",                cat: "6", amarilla: "-", roja: "-" },
                { num: 213, pos: "40 años", nombre: "Juan Ramon Sanchez Villalvazo",         cat: "8", amarilla: "-", roja: "-" },
                { num: 270, pos: "31 años", nombre: "Marco Vizcarra Diaz",                   cat: "6", amarilla: "-", roja: "-" },
                { num: 262, pos: "42 años", nombre: "Moises Ramirez Ballardo ",              cat: "8", amarilla: "-", roja: "-" },
                { num: 269, pos: "45años",  nombre: "Raul Vizcarra Diaz",                    cat: "8", amarilla: "-", roja: "-" },
                { num: 214, pos: "26 años", nombre: "Victor Hugo Flores Bartolo",            cat: "2", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "Cesar Lara" }],
            calendario: [
                { j: "J1", fecha: "Mar 08/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/Pansa_Brava.png",          res: "2 - 3",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J2", fecha: "Lun 28/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/Diablos_Gordos.png",       res: "1 - 5",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J3", fecha: "Lun 21/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/Pansa_Brava.png",          res: "5 - 0",           visita: "assets/logos/jalisco_FC.png" },
                { j: "J4", fecha: "Lun 05/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/Titanes.png",              res: "0 - 5",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J5", fecha: "Lun 12/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",  res: "2 - 5",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J6", fecha: "Lun 19/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Pansa_Brava.png",          res: "2 - 1",           visita: "assets/logos/Robles.png" },
                { j: "J7", fecha: "Lun 26/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/Furia_Roja.png",           res: "2 - 0",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J8", fecha: "Mar 03/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/Pansa_Brava.png",          res: "2 (2) - (3) 2",   visita: "assets/logos/7_Mares.png" },
                { j: "J9", fecha: "Mar 10/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/villalobos.png",           res: "2 -3 ",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J10",fecha: "Mar 17/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/Pansa_Brava.png",          res: "3 -2 ",           visita: "assets/logos/chuperamigos.png" },
                { j: "J11",fecha: "Lun 23/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/belicones.png",            res: "2 - 4",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J12",fecha: "Lun 30/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Tortilleros.png",          res: "0 - 3",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J13",fecha: "Mar 08/Dic/2026", hora: "22:10 Hrs", local: "assets/logos/Pansa_Brava.png",          res: "5 - 0",           visita: "assets/logos/Rayados.png" }
            ]
        },
        "6": { // Diablos Gordos
            plantilla: [
                { num: 80, pos: "34 años", nombre: "Abraham Barreto Robles",            cat: "8", amarilla: "-", roja: "-" },
                { num: 89, pos: "25 años", nombre: "Alan Chavez Gil",                   cat: "10", amarilla: "-", roja: "-" },
                { num: 87, pos: "46 años", nombre: "Andres Chavez Tovar",               cat: "9", amarilla: "-", roja: "-" },
                { num: 84, pos: "25 años", nombre: "Carlos Jair Meza Nava",             cat: "9", amarilla: "1", roja: "-" },
                { num: 75, pos: "36 años", nombre: "Christian Chávez Rojas",            cat: "8", amarilla: "-", roja: "-" },
                { num: 90, pos: "23 años", nombre: "Edgar Alfredo Rodriguez Virgen",    cat: "10", amarilla: "", roja: "-" },
                { num: 283,pos: "30 años", nombre: "Francisco Rafael Delgadillo Medina",cat: "9", amarilla: "-", roja: "-" },
                { num: 86, pos: "19 años", nombre: "Hector Javier Guerrero Naranjo",    cat: "8", amarilla: "-", roja: "-" },
                { num: 76, pos: "23 años", nombre: "Jairo Adan Gonzalez Alaniz",        cat: "8", amarilla: "-", roja: "-" },
                { num: 74, pos: "22 años", nombre: "Jonathan Misael Tapia Santana",     cat: "9", amarilla: "-", roja: "-" },
                { num: 82, pos: "29 años",  nombre: "Jorge Alberto Guerrero Delgadillo",cat: "8", amarilla: "-", roja: "-" },
                { num: 73, pos: "33 años", nombre: "Jose Norberto Ramos Zamora",        cat: "7", amarilla: "-", roja: "-" },
                { num: 83, pos: "22 años", nombre: "Juan Carlos Navarro Robles",        cat: "9", amarilla: "-", roja: "-" },
                { num: 88, pos: "39 años", nombre: "Juan Chavez Aguilar",               cat: "10", amarilla: "-", roja: "-" },
                { num: 78, pos: "20 años", nombre: "Luis Fernando Guerrero Delgadillo", cat: "8", amarilla: "-", roja: "-" },
                { num: 81, pos: "46 años", nombre: "Luis Jorge Guerrero Perez",         cat: "10", amarilla: "-", roja: "-" },
                { num: 85, pos: "40 años", nombre: "Manuel López Mundo",                cat: "9", amarilla: "-", roja: "-" },
                { num: 77, pos: "29 años", nombre: "Salvador Ochoa Guerrero",           cat: "7", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "Jorge Alberto Guerrero" }],
            calendario: [
                { j: "J1",  fecha: "Lun 07/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/Titanes.png",          res: "1 (10) - (9) 1",  visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J2",  fecha: "Lun 28/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "1 - 5",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J3",  fecha: "Mar 22/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/Robles.png",           res: "1 - 4",           visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J4",  fecha: "Mar 06/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "1 - 0",           visita: "assets/logos/Furia_Roja.png" },
                { j: "J5",  fecha: "Lun 12/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/7_Mares.png",          res: "6 - 3",           visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J6",  fecha: "Lun 19/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/villalobos.png",       res: "1 (0) - (2) 1",   visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J7",  fecha: "Mar 27/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "3 - 2",           visita: "assets/logos/chuperamigos.png" },
                { j: "J8",  fecha: "Lun 02/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/belicones.png",        res: "0 - 5",           visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J9",  fecha: "Mar 10/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "4 -0 ",           visita: "assets/logos/Tortilleros.png" },
                { j: "J10", fecha: "Mar 17/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/Rayados.png",          res: "2 - 5",           visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J11", fecha: "Lun 23/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "4 - 2",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J12", fecha: "Mar 01/Dic/2026", hora: "20:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "1 - 3",              visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J13", fecha: "Lun 07/Dic/2026", hora: "23:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "5 - 0",           visita: "assets/logos/jalisco_FC.png" }
            ]
        },  
        "7": { // Rayados FC
            plantilla: [
                { num: 208, pos: "25 años", nombre: "Brayan Tesualdo Deniz López",          cat: "4", amarilla: "-", roja: "-" },
                { num: 202, pos: "45 años", nombre: "Carlos Huerta Jimenez",                cat: "9", amarilla: "-", roja: "-" },
                { num: 192, pos: "27 años", nombre: "Elvis Aron de la Rosa Hernández",      cat: "6", amarilla: "-", roja: "-" },
                { num: 193, pos: "25 años", nombre: "Felipe de Jesús Castellón De la Rosa", cat: "9", amarilla: "-", roja: "-" },
                { num: 0,   pos: "- años",  nombre: "Jesus Castelllon Ortiz",               cat: "2", amarilla: "-", roja: "-" },
                { num: 191, pos: "24 años", nombre: "Joel Heriberto Castañeda López",       cat: "9", amarilla: "2", roja: "-" },
                { num: 199, pos: "34 años", nombre: "Jose Octavio Ponce Fonseca",           cat: "7", amarilla: "-", roja: "-" },
                { num: 200, pos: "24 años", nombre: "Leobardo Leonel de la Rosa Hernádez",  cat: "9", amarilla: "-", roja: "-" },
                { num: 194, pos: "29 años", nombre: "Marco Antonio Castellón De la Rosa",   cat: "4", amarilla: "-", roja: "-" },
                { num: 197, pos: "25 años", nombre: "Oscar Ulises Guerrero Huerta",         cat: "6", amarilla: "-", roja: "1" },
                { num: 198, pos: "34 años", nombre: "Pablo Misael Santana Pelayo",          cat: "9", amarilla: "2", roja: "-" },
                { num: 196, pos: "27 años", nombre: "Pedro Alejandro Paez Llamas",          cat: "8", amarilla: "1", roja: "-" },
                { num: 201, pos: "35 años", nombre: "Ramon Zamora Chavez",                  cat: "3", amarilla: "-", roja: "-" },
                { num: 207, pos: "30 años", nombre: "Roberto López López",                  cat: "4", amarilla: "-", roja: "-" },
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "Felipe de Jesús Castellón" }],
            calendario: [
                { j: "J1",  fecha: "Mar 08/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/Robles.png",           res: "4 - 2",           visita: "assets/logos/Rayados.png" },
                { j: "J2",  fecha: "Mie 16/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/Furia_Roja.png",       res: "8 - 2",           visita: "assets/logos/Rayados.png" },
                { j: "J3",  fecha: "Mar 22/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/Rayados.png",          res: "3 - 1",           visita: "assets/logos/7_Mares.png" },
                { j: "J4",  fecha: "Mar 05/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/villalobos.png",       res: "2 (3) - (2) 2",   visita: "assets/logos/Rayados.png" },
                { j: "J5",  fecha: "Mar 13/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/Rayados.png",          res: "2 - 3",           visita: "assets/logos/chuperamigos.png" },
                { j: "J6",  fecha: "Mar 20/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/belicones.png",        res: "2 - 4",           visita: "assets/logos/Rayados.png" },
                { j: "J7",  fecha: "Lun 26/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Rayados.png",          res: "0 - 3",           visita: "assets/logos/Tortilleros.png" },
                { j: "J8",  fecha: "Mar 03/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Rayados.png",          res: "0 - 5",           visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J9",  fecha: "Lun 09/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/JR Transmisiones.png", res: "5 -0",            visita: "assets/logos/Rayados.png" },
                { j: "J10", fecha: "Mar 17/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/Rayados.png",          res: "2 - 5",           visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J11", fecha: "Lun 23/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/Rayados.png",          res: "5 - 0",           visita: "assets/logos/jalisco_FC.png" },
                { j: "J12",fecha: "Mar 01/Dic/2026", hora: "21:10 Hrs", local: "assets/logos/Rayados.png",           res: "2(4) - (3) 2",    visita: "assets/logos/Titanes.png" },
                { j: "J13",fecha: "Mar 08/Dic/2026", hora: "22:10 Hrs", local: "assets/logos/Pansa_Brava.png",       res: "5 - 0",           visita: "assets/logos/Rayados.png" }
            ]
        },
        "8": { // Tortilleros FC
            plantilla: [
                { num: 166, pos: "24 años", nombre: "Aaron Ezequiel Cisneros Sandoval",     cat: "1", amarilla: "-", roja: "-" },
                { num: 220, pos: "30 años", nombre: "Daniel Salvador Flores Olague",        cat: "10", amarilla: "-", roja: "-" },
                { num: 225, pos: "21 años", nombre: "Diego De Jesus Avalos Salgado",        cat: "9", amarilla: "1", roja: "-" },
                { num: 223, pos: "33 años", nombre: "Efraín López",                         cat: "7", amarilla: "-", roja: "-" },
                { num: 164, pos: "26 años", nombre: "Gustavo Gomez T.",                     cat: "10", amarilla: "-", roja: "-" },
                { num: 165, pos: "28 años", nombre: "Hugo Ernesto Cisneros Covarrubias",    cat: "5", amarilla: "1", roja: "1" },
                { num: 219, pos: "29 años", nombre: "Jesus Jafeth González Ventura",        cat: "9", amarilla: "-", roja: "-" },
                { num: 221, pos: "33 años", nombre: "Jose Antonio Perez Peña",              cat: "9", amarilla: "-", roja: "-" },
                { num: 190, pos: "29 años", nombre: "Jose Jareth González Ventura",         cat: "9", amarilla: "-", roja: "-" },
                { num: 218, pos: "29 años", nombre: "Jose Julian Cisneros C.",              cat: "6", amarilla: "3", roja: "-" },
                { num: 224, pos: "37 años", nombre: "Juan Manuel Olague",                   cat: "4", amarilla: "-", roja: "-" },
                { num: 167, pos: "27 años", nombre: "Luis Fernando Cayetano Reyes",         cat: "4", amarilla: "-", roja: "-" },
                { num: 222, pos: "29 años", nombre: "Luis Gaspar Aguila",                   cat: "5", amarilla: "-", roja: "-" },
                { num: 189, pos: "28 años", nombre: "Oswaldo Cisneros",                     cat: "10", amarilla: "-", roja: "-" },
                { num: 163, pos: "33 años", nombre: "Ruben Gaspar Aguila",                  cat: "8", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "Oswaldo Cisneros" }],
            calendario: [
                { j: "J1",  fecha: "Mar 08/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/Tortilleros.png",      res: "2 (3) - (1) 2",    visita: "assets/logos/Furia_Roja.png" },
                { j: "J2",  fecha: "Lun 28/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/7_Mares.png",          res: "3 - 4",            visita: "assets/logos/Tortilleros.png" },
                { j: "J3",  fecha: "Mar 22/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/Tortilleros.png",      res: "1 - 0",            visita: "assets/logos/villalobos.png" },
                { j: "J4",  fecha: "Mar 06/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/chuperamigos.png",     res: "4 - 0",            visita: "assets/logos/Tortilleros.png" },
                { j: "J5",  fecha: "Lun 12/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/Tortilleros.png",      res: "1 - 4",            visita: "assets/logos/belicones.png" },
                { j: "J6",  fecha: "Lun 19/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/Tortilleros.png",      res: "1 - 2",            visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J7",  fecha: "Lun 26/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Rayados.png",          res: "0 - 3",            visita: "assets/logos/Tortilleros.png" },
                { j: "J8",  fecha: "Lun 02/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/Tortilleros.png",      res: "0 - 3",            visita: "assets/logos/JR Transmisiones.png" },
                { j: "J9",  fecha: "Mar 10/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "4 - 0",            visita: "assets/logos/Tortilleros.png" },
                { j: "J10", fecha: "Lun 16/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",       res: "0 - 5",            visita: "assets/logos/Tortilleros.png" },
                { j: "J11", fecha: "Mar 24/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Titanes.png",          res: "3 - 1",            visita: "assets/logos/Tortilleros.png" },
                { j: "J12", fecha: "Lun 30/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Tortilleros.png",      res: "0 - 3",            visita: "assets/logos/Pansa_Brava.png" },
                { j: "J13", fecha: "Lun 07/Dic/2026", hora: "20:10 Hrs", local: "assets/logos/Tortilleros.png",      res: "2 - 3",            visita: "assets/logos/Robles.png" }
            ]
        },
        "9": { // Carnicería Villalobos
            plantilla: [
                { num: 12, pos: "22 años", nombre: "Alexis Pelayo",                 cat: "3", amarilla: "-", roja: "-" },
                { num: 1,  pos: "38 años", nombre: "Carlos Toscano Moya",           cat: "8", amarilla: "-", roja: "-" },
                { num: 18, pos: "26 años", nombre: "Cesar Cuevas Esparza",          cat: "7", amarilla: "-", roja: "-" },
                { num: 7,  pos: "24 años", nombre: "Cristian Beatriz Contreras",    cat: "10", amarilla: "-", roja: "-" },
                { num: 4,  pos: "24 años", nombre: "Cristian Hernandez Zuñiga",     cat: "6", amarilla: "1", roja: "-" },
                { num: 6,  pos: "30 años", nombre: "Cristian Pelayo Santana",       cat: "9", amarilla: "-", roja: "-" },
                { num: 14, pos: "37 años", nombre: "Eduardo Chagollan García",      cat: "10", amarilla: "-", roja: "-" },
                { num: 11, pos: "25 años", nombre: "Jesus Alberto Carrillo Pelayo", cat: "7", amarilla: "-", roja: "-" },
                { num: 10, pos: "- años",  nombre: "Josue Rodriguez Flores",        cat: "9", amarilla: "-", roja: "-" },
                { num: 5,  pos: "50 años", nombre: "Juan Hernandez Garcia",         cat: "9", amarilla: "-", roja: "-" },
                { num: 15, pos: "32 años", nombre: "Luis Carlos Alberto Hernandez", cat: "8", amarilla: "-", roja: "1" },
                { num: 267,pos: "39 años",  nombre: "Oscar Vazquez Nogales",        cat: "6", amarilla: "-", roja: "-" },
                { num: 17, pos: "27 años", nombre: "Oswald Medina Urbano",          cat: "8", amarilla: "-", roja: "-" },
                { num: 2,  pos: "25 años", nombre: "Ramiro Arteaga Salas",          cat: "9", amarilla: "-", roja: "-" },
                { num: 3,  pos: "26 años", nombre: "Ramiro Avalos Aldaco",          cat: "4", amarilla: "-", roja: "-" },
                { num: 13, pos: "- años",  nombre: "Rodolfo Aldaco",                cat: "4", amarilla: "-", roja: "-" },
                { num: 16, pos: "37 años", nombre: "Victor Manuel Salgado",         cat: "7", amarilla: "1", roja: "-" },
                { num: 8,  pos: "24 años", nombre: "Wilber Pelayo Peña",            cat: "10", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "Ramiro Arteaga Salas" }, { cargo: "Entrenador", nombre: "Jose Luis Padilla Perez" }],
            calendario: [
                { j: "J1", fecha: "Lun 07/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/chuperamigos.png",         res: "1 - 2",           visita: "assets/logos/villalobos.png" },
                { j: "J2", fecha: "Lun 14/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/villalobos.png",           res: "3 (3) - (2) 3",   visita: "assets/logos/belicones.png" },
                { j: "J3", fecha: "Mar 22/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/Tortilleros.png",          res: "1 - 0",           visita: "assets/logos/villalobos.png" },
                { j: "J4", fecha: "Mar 05/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/villalobos.png",           res: "2 (3) - (2) 2",   visita: "assets/logos/Rayados.png" },
                { j: "J5", fecha: "Mar 13/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/JR Transmisiones.png",     res: "3 (8) - (7) 3",   visita: "assets/logos/villalobos.png" },
                { j: "J6", fecha: "Lun 19/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/villalobos.png",           res: "1 (0) - (2) 1",   visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J7", fecha: "Lun 26/Oct/2026", hora: "23:10 Hrs", local: "assets/logos/villalobos.png",           res: "5 - 0",           visita: "assets/logos/jalisco_FC.png" },
                { j: "J8", fecha: "Mar 03/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/Titanes.png",              res: "5 - 0",           visita: "assets/logos/villalobos.png" },
                { j: "J9", fecha: "Mar 10/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/villalobos.png",           res: "2 - 3",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J10",fecha: "Mar 17/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Robles.png",               res: "1 (5) - (6) 1",   visita: "assets/logos/villalobos.png" },
                { j: "J11",fecha: "Mar 24/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/villalobos.png",           res: "4 - 2 ",          visita: "assets/logos/Furia_Roja.png" },
                { j: "J12",fecha: "Lun 30/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/7_Mares.png",              res: "1 - 2",           visita: "assets/logos/villalobos.png" },
                { j: "J13",fecha: "Mar 08/Dic/2026", hora: "21:10 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",  res: "3 (3) - (2) 3",   visita: "assets/logos/villalobos.png" }
            ]
        },
        "10": { // Gordos Belicones
            plantilla: [
                { num: 113, pos: "28 años", nombre: "Adán García Paz",                  cat: "4", amarilla: "-", roja: "-" },
                { num: 126, pos: "26 años", nombre: "Alejandro Sánchez Verde",          cat: "7", amarilla: "-", roja: "-" },
                { num: 114, pos: "43 años", nombre: "Álvaro Rodríguez Ávalos",          cat: "7", amarilla: "-", roja: "-" },
                { num: 117, pos: "42 años", nombre: "Antonio Reyes Naranjo",            cat: "5", amarilla: "-", roja: "-" },
                { num: 124, pos: "25 años", nombre: "Christian Alonso Alexis Aguilar Ponce",             cat: "7", amarilla: "-", roja: "-" },
                { num: 111, pos: "38 años", nombre: "Christian Alonso Nuñez García",              cat: "7", amarilla: "1", roja: "-" },
                { num: 115, pos: "36 años", nombre: "Fernando Paiz Lugo",               cat: "7", amarilla: "-", roja: "-" },
                { num: 120, pos: "37 años", nombre: "Hermes Adalberto Orozco Paredes",  cat: "5", amarilla: "-", roja: "-" },
                { num: 119, pos: "36 años", nombre: "Javier Ernesto García Gaspar",     cat: "5", amarilla: "-", roja: "-" },
                { num: 121, pos: "26 años", nombre: "José Francisco Gómez Maldonado",   cat: "5", amarilla: "-", roja: "-" },
                { num: 122, pos: "34 años", nombre: "José Manuel Pizano Gómez",         cat: "6", amarilla: "-", roja: "-" },
                { num: 118, pos: "37 años", nombre: "Juan Carlos Sánchez Hernández",    cat: "7", amarilla: "2", roja: "-" },
                { num: 109, pos: "40 años", nombre: "Juan Paulo Limón Trinidad",        cat: "7", amarilla: "-", roja: "-" },
                { num: 112, pos: "28 años", nombre: "Luis Alberto Ríos Carrizales",     cat: "6", amarilla: "-", roja: "-" },
                { num: 123, pos: "27 años", nombre: "Luis David Hernández Salazar",     cat: "5", amarilla: "-", roja: "-" },
                { num: 125, pos: "39 años", nombre: "Martín Roberto Larios",            cat: "6", amarilla: "-", roja: "-" },
                { num: 116, pos: "36 años", nombre: "Néstor Daniel Rodríguez Ávalos",   cat: "7", amarilla: "2", roja: "-" },
                { num: 110, pos: "25 años", nombre: "Rafael Ceja Flores",               cat: "7", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [
                { cargo: "Equipero", nombre: "José Manuel Pizano Gómez & Juan Paulo Limón Trinidad" }
            ],
            calendario: [
                { j: "J1",  fecha: "Lun 07/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/belicones.png",               res: "3 - 2",           visita: "assets/logos/7_Mares.png" },
                { j: "J2",  fecha: "Lun 14/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/villalobos.png",              res: "3 (3) - (2) 3",   visita: "assets/logos/belicones.png" },
                { j: "J3",  fecha: "Lun 21/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/belicones.png",               res: "8 - 0",           visita: "assets/logos/chuperamigos.png" },
                { j: "J4",  fecha: "Lun 05/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/belicones.png",               res: "2 (3) - (4) 2",   visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J5",  fecha: "Lun 12/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/Tortilleros.png",             res: "1 - 4",           visita: "assets/logos/belicones.png" },
                { j: "J6",  fecha: "Mar 20/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/belicones.png",               res: "2 - 4",           visita: "assets/logos/Rayados.png" },
                { j: "J7",  fecha: "Lun 26/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/JR Transmisiones.png",        res: "4 - 3",           visita: "assets/logos/belicones.png" },
                { j: "J8",  fecha: "Lun 02/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/belicones.png",               res: "0 - 5",           visita: "assets/logos/Diablos_Gordos.png" },
                { j: "J9",  fecha: "Lun 09/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/belicones.png",               res: "5 - 0",           visita: "assets/logos/jalisco_FC.png" },
                { j: "J10", fecha: "Lun 16/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/belicones.png",               res: "5 - 0 ",          visita: "assets/logos/Titanes.png" },
                { j: "J11", fecha: "Lun 23/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/belicones.png",               res: "2  -4",           visita: "assets/logos/Pansa_Brava.png" },
                { j: "J12", fecha: "Mar 01/Dic/2026", hora: "22:10 Hrs", local: "assets/logos/Robles.png",                  res: "2 - 3",           visita: "assets/logos/belicones.png" },
                { j: "J13", fecha: "Lun 07/Dic/2026", hora: "22:10 Hrs", local: "assets/logos/belicones.png",               res: "1 - 4",           visita: "assets/logos/Furia_Roja.png" }
            ]
        },
        "11": { // JR Transmisiones
            plantilla: [
                { num: 43,  pos: "46 años", nombre: "Adán Mercado Ballardo",            cat: "6", amarilla: "-", roja: "-" },
                { num: 49,  pos: "20 años", nombre: "Alexis Orlando Mercado Rodríguez", cat: "8", amarilla: "-", roja: "-" },
                { num: 51,  pos: "25 años", nombre: "Bernardo Antonio Peña García",     cat: "9", amarilla: "-", roja: "-" },
                { num: 238, pos: "42 años", nombre: "Edgar Roberto Contreras Roque",    cat: "8", amarilla: "-", roja: "-" },
                { num: 45,  pos: "28 años", nombre: "Félix Cuevas Sánchez",             cat: "8", amarilla: "-", roja: "1" },
                { num: 241, pos: "44 años", nombre: "Gonzalo Martinez Gaviño",          cat: "5", amarilla: "-", roja: "-" },
                { num: 52,  pos: "44 años", nombre: "Jorge Román Ortega Tapia",         cat: "9", amarilla: "-", roja: "-" },
                { num: 41,  pos: "40 años", nombre: "José Arturo Alanis Suarez",        cat: "9", amarilla: "-", roja: "-" },
                { num: 42,  pos: "41 años", nombre: "José Manuel Mercado Ballardo",     cat: "7", amarilla: "1", roja: "-" },
                { num: 39,  pos: "39 años", nombre: "Juan Gerardo Alaniz Sánchez",      cat: "8", amarilla: "-", roja: "1" },
                { num: 54,  pos: "28 años", nombre: "Luis Alfredo Alanís Avalos",       cat: "7", amarilla: "-", roja: "-" },
                { num: 47,  pos: "34 años", nombre: "Luis Carlos Mercado García",       cat: "9", amarilla: "-", roja: "-" },
                { num: 38,  pos: "40 años", nombre: "Luis Jorge López Martínez",        cat: "8", amarilla: "-", roja: "-" },
                { num: 40,  pos: "27 años", nombre: "Miguel Ángel Gutierrez Ortega",    cat: "5", amarilla: "-", roja: "-" },
                { num: 44,  pos: "47 años", nombre: "Omar Alejandro Tapia Najera",      cat: "6", amarilla: "-", roja: "-" },
                { num: 50,  pos: "25 años", nombre: "Osmand Cabain Ortega Cárdenas",    cat: "9", amarilla: "-", roja: "-" },
                { num: 53,  pos: "37 años", nombre: "Pedro González Pérez",             cat: "9", amarilla: "-", roja: "-" },
                { num: 37,  pos: "28 años", nombre: "Rodolfo Alejandro Tapia Casillas", cat: "6", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "" }],
            calendario: [
                { j: "J1",  fecha: "Mar 08/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/Pansa_Brava.png",      res: "2 - 3",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J2",  fecha: "Lun 28/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/JR Transmisiones.png", res: "0 - 0",           visita: "assets/logos/Robles.png" },
                { j: "J3",  fecha: "Mie 23/Sep/2026", hora: "19:40 Hrs", local: "assets/logos/Furia_Roja.png",       res: "0 - 5",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J4",  fecha: "Lun 05/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/7_Mares.png",          res: "4 - 2",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J5",  fecha: "Mar 13/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/JR Transmisiones.png", res: "3 (8) - (7) 3",   visita: "assets/logos/villalobos.png" },
                { j: "J6",  fecha: "Mar 20/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/chuperamigos.png",     res: "3 - 4",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J7",  fecha: "Lun 26/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/JR Transmisiones.png", res: "4 - 3",           visita: "assets/logos/belicones.png" },
                { j: "J8",  fecha: "Lun 02/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/Tortilleros.png",      res: "0 - 3",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J9",  fecha: "Lun 09/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/JR Transmisiones.png", res: "5- 0",            visita: "assets/logos/Rayados.png" },
                { j: "J10", fecha: "Lun 16/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/JR Transmisiones.png", res: "0 - 1",           visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J11", fecha: "Lun 23/Nov/2026", hora: "22:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "4 - 2",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J12", fecha: "Lun 30/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",       res: "0 - 5",           visita: "assets/logos/JR Transmisiones.png" },
                { j: "J13",fecha: "Mar 08/Dic/2026", hora: "21:10 Hrs", local: "assets/logos/Titanes.png",           res: "0 - 4",           visita: "assets/logos/JR Transmisiones.png"}
            ]
        },
        "12": { // Chuper Amigos
            plantilla: [
                { num: 29, pos: "35 años", nombre: "Alejandro Pelayo G.",               cat: "3", amarilla: "1", roja: "-" },
                { num: 24, pos: "45 años", nombre: "Alejandro Rangel",                  cat: "10", amarilla: "-", roja: "-" },
                { num: 20, pos: "43 años", nombre: "Ángel Vazquez",                     cat: "7", amarilla: "-", roja: "-" },
                { num: 35, pos: "39 años", nombre: "Christian G. Martell Suárez",       cat: "1", amarilla: "-", roja: "-" },
                { num: 23, pos: "22 años", nombre: "Dionicio de Jesus Avalos Fausto",   cat: "9", amarilla: "-", roja: "-" },
                { num: 31, pos: "42 años", nombre: "Enrique Zúñiga Casillas",           cat: "9", amarilla: "2", roja: "-" },
                { num: 32, pos: "34 años", nombre: "Felipe de Jesus Elizondo M.",       cat: "1", amarilla: "-", roja: "-" },
                { num: 21, pos: "40 años", nombre: "J. Manuel Vizcarra Quintero",       cat: "4", amarilla: "-", roja: "-" },
                { num: 28, pos: "39 años", nombre: "Jesús Bautista Redondo",            cat: "9", amarilla: "-", roja: "-" },
                { num: 19, pos: "36 años", nombre: "José Angel Isidro",                 cat: "5", amarilla: "-", roja: "-" },
                { num: 36, pos: "40 años", nombre: "José de Jesús Contreras Aceves",    cat: "6", amarilla: "1", roja: "-" },
                { num: 30, pos: "29 años", nombre: "Jose Eduardo Arcega Vera",          cat: "6", amarilla: "-", roja: "-" },
                { num: 22, pos: "40 años", nombre: "Juan Andres Vázquez Guerra",        cat: "9", amarilla: "-", roja: "-" },
                { num: 26, pos: "34 años", nombre: "Juan Antonio Cervantes Díaz",       cat: "10", amarilla: "-", roja: "-" },
                { num: 34, pos: "40 años", nombre: "Luis Javier Fabian Contreras",      cat: "4", amarilla: "-", roja: "-" },
                { num: 27, pos: "39 años", nombre: "Luis Manuel Avalos Fregoso",        cat: "8", amarilla: "-", roja: "-" },
                { num: 25, pos: "40 años", nombre: "Mario Alberto Torres Suarez",       cat: "6", amarilla: "-", roja: "-" },
                { num: 33, pos: "31 años", nombre: "Victor Alfonso Contreras Gonzalez", cat: "9", amarilla: "-", roja: "-" }
            ],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "Alejandro Rangel" }],
            calendario: [
                { j: "J1", fecha: "Lun 07/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/chuperamigos.png",     res: "1 - 2",               visita: "assets/logos/villalobos.png" },
                { j: "J2", fecha: "Lun 14/Sep/2026", hora: "20:10 Hrs", local: "assets/logos/chuperamigos.png",     res: "3 - 4",               visita: "assets/logos/Cruz_Azul_mezquitan.png" },
                { j: "J3", fecha: "Lun 21/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/belicones.png",        res: "8 - 0",               visita: "assets/logos/chuperamigos.png" },
                { j: "J4", fecha: "Mar 06/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/chuperamigos.png",     res: "4 - 0",               visita: "assets/logos/Tortilleros.png" },
                { j: "J5", fecha: "Mar 13/Oct/2026", hora: "21:10 Hrs", local: "assets/logos/Rayados.png",          res: "2 - 3",               visita: "assets/logos/chuperamigos.png" },
                { j: "J6", fecha: "Mar 20/Oct/2026", hora: "22:10 Hrs", local: "assets/logos/chuperamigos.png",     res: "3 - 4",               visita: "assets/logos/JR Transmisiones.png" },
                { j: "J7", fecha: "Mar 27/Oct/2026", hora: "20:10 Hrs", local: "assets/logos/Diablos_Gordos.png",   res: "3 - 2",               visita: "assets/logos/chuperamigos.png" },
                { j: "J8", fecha: "Lun 02/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",       res: "0 - 5",               visita: "assets/logos/chuperamigos.png" },
                { j: "J9", fecha: "Mar 10/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/chuperamigos.png",     res: "0 (1) - (2) 0",       visita: "assets/logos/Titanes.png" },
                { j: "J10",fecha: "Mar 17/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/Pansa_Brava.png",      res: "3 - 2 ",              visita: "assets/logos/chuperamigos.png" },
                { j: "J11",fecha: "Mar 24/Nov/2026", hora: "21:10 Hrs", local: "assets/logos/chuperamigos.png",     res: "5 - 4",               visita: "assets/logos/Robles.png" },
                { j: "J12",fecha: "Lun 30/Nov/2026", hora: "20:10 Hrs", local: "assets/logos/Furia_Roja.png",       res: "1 - 2",               visita: "assets/logos/chuperamigos.png" },
                { j: "J13",fecha: "Lun 07/Dic/2026", hora: "21:10 Hrs", local: "assets/logos/chuperamigos.png",     res: "1 - 2",               visita: "assets/logos/7_Mares.png" }
            ],
        },
        "13": { // Jalisco FC
            plantilla: [],
            cuerpoTecnico: [{ cargo: "Equipero", nombre: "" }],
            calendario: [
                { j: "J1",  fecha: "Mie 23/Sep/2026", hora: "19:40 Hrs", local: "assets/logos/Cruz_Azul_mezquitan.png",  res: "5 - 0", visita: "assets/logos/jalisco_FC.png" },
                { j: "J2",  fecha: "Lun 14/Sep/2026", hora: "21:10 Hrs", local: "assets/logos/jalisco_FC.png",           res: "0 - 5", visita: "assets/logos/Titanes.png" },
                { j: "J3",  fecha: "Lun 21/Sep/2026", hora: "22:10 Hrs", local: "assets/logos/Pansa_Brava.png",          res: "5 - 0", visita: "assets/logos/jalisco_FC.png" },
                { j: "J4",  fecha: "Mar 06/Oct/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",           res: "0 - 5", visita: "assets/logos/Robles.png" },
                { j: "J5",  fecha: "Mar 13/Oct/2026", hora: "23:10 Hrs", local: "assets/logos/Furia_Roja.png",           res: "5 - 0", visita: "assets/logos/jalisco_FC.png" },
                { j: "J6",  fecha: "Mar 20/Oct/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",           res: "0 - 5", visita: "assets/logos/7_Mares.png" },
                { j: "J7",  fecha: "Lun 26/Oct/2026", hora: "23:10 Hrs", local: "assets/logos/villalobos.png",           res: "5 - 0", visita: "assets/logos/jalisco_FC.png" },
                { j: "J8",  fecha: "Lun 02/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",           res: "0 - 5", visita: "assets/logos/chuperamigos.png" },
                { j: "J9",  fecha: "Lun 09/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/belicones.png",            res: "5 - 0", visita: "assets/logos/jalisco_FC.png" },
                { j: "J10", fecha: "Lun 16/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",           res: "0 - 5", visita: "assets/logos/Tortilleros.png" },
                { j: "J11", fecha: "Lun 23/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/Rayados.png",              res: "5 - 0", visita: "assets/logos/jalisco_FC.png" },
                { j: "J12", fecha: "Lun 30/Nov/2026", hora: "23:10 Hrs", local: "assets/logos/jalisco_FC.png",           res: "0 - 5", visita: "assets/logos/JR Transmisiones.png" },
                { j: "J13", fecha: "Lun 07/Dic/2026", hora: "23:10 Hrs", local: "assets/logos/Diablos_Gordos.png",       res: "5 - 0", visita: "assets/logos/jalisco_FC.png" }
            ]
        }
    };

    // ==========================================
    // 4. FUNCIÓN PARA CALCULAR LA RACHA
    // ==========================================
    function calcularRacha(equipoObj, calendarioPartidos) {
        if (!calendarioPartidos || calendarioPartidos.length === 0) return [];
        const racha = [];
        const logoActual = equipoObj.logo;

        calendarioPartidos.forEach(p => {
            // Si el resultado está vacío o sólo tiene espacios en blanco, se marca como Perdido (P)
            if (!p.res || p.res.trim() === "") {
                racha.push("P");
                return;
            }

            if (p.res.toLowerCase() === "vs" || p.res.includes("Por definir")) return;

            const partes = p.res.split("-");
            if (partes.length !== 2) return;

            const numLocalMatch = partes[0].trim().match(/^(\d+)/);
            const numVisitaMatch = partes[1].trim().match(/(\d+)$/);
            if (!numLocalMatch || !numVisitaMatch) return;

            const golesLoc = parseInt(numLocalMatch[1], 10);
            const golesVis = parseInt(numVisitaMatch[1], 10);
            const esLocal = (p.local === logoActual);

            if (golesLoc === golesVis) {
                racha.push("E");
            } else if (esLocal) {
                racha.push(golesLoc > golesVis ? "G" : "P");
            } else {
                racha.push(golesVis > golesLoc ? "G" : "P");
            }
        });
        return racha;
    }

    // ==========================================
    // 5. RENDER DINÁMICO EN PÁGINA
    // ==========================================
    const equipo = equipos.find(e => e.id === equipoId);
    if (equipoId !== null && !isNaN(equipoId) && equipo) {
        const nameElement = document.getElementById('detail-name');
        const logoElement = document.getElementById('detail-logo');
        if (nameElement) nameElement.innerText = equipo.nombre;
        if (logoElement) {
            if (equipo.logo !== "") {
                logoElement.src = equipo.logo;
                logoElement.style.display = "block";
            } else {
                logoElement.style.display = "none";
            }
        }

        const datosCalendario = detallesPorEquipo[equipoId]?.calendario || [];
        const rachaCalculada = calcularRacha(equipo, datosCalendario);

        const datosDelEquipo = detallesPorEquipo[equipoId] || { plantilla: [] };
        let ta = 0, tr = 0;
        datosDelEquipo.plantilla.forEach(j => {
            if (j.amarilla && j.amarilla !== "-") ta += parseInt(j.amarilla);
            if (j.roja && j.roja !== "-") tr += parseInt(j.roja);
        });

        const posEquipo = clasificacion.findIndex(eq => eq.nombre === equipo.nombre) + 1;
        const cociente = equipo.pj > 0 ? (equipo.pts / equipo.pj).toFixed(2) : "0.00";

        const statPos = document.getElementById("stat-pos");
        const statPts = document.getElementById("stat-pts");
        const statPj = document.getElementById("stat-pj");
        const statCociente = document.getElementById("stat-cociente");
        const statGf = document.getElementById("stat-gf");
        const statGc = document.getElementById("stat-gc");
        const statDg = document.getElementById("stat-dg");
        const statTarjetas = document.getElementById("stat-tarjetas");

        if (statPos) statPos.innerText = posEquipo > 0 ? posEquipo : "-";
        if (statPts) statPts.innerText = equipo.pts;
        if (statPj) statPj.innerText = equipo.pj;
        if (statCociente) statCociente.innerText = cociente;
        if (statGf) statGf.innerText = equipo.gf;
        if (statGc) statGc.innerText = equipo.gc;
        if (statDg) statDg.innerText = equipo.dg;
        if (statTarjetas) statTarjetas.innerText = `${ta} / ${tr}`;

        const rachaContenedor = document.getElementById("racha-contenedor");
        if (rachaContenedor) {
            rachaContenedor.innerHTML = "";
            rachaCalculada.forEach(res => {
                const badge = document.createElement("span");
                badge.className = `badge-racha racha-${res.toLowerCase()}`;
                badge.innerText = res.toUpperCase();
                rachaContenedor.appendChild(badge);
            });
        }
    }

    // ==========================================
    // 6. RENDER DE TABLAS (PLANTILLA, TÉCNICO, CALENDARIO)
    // ==========================================
    const datosDelEquipo = detallesPorEquipo[equipoId] || {
        plantilla: [{ num: "-", pos: "-", nombre: "Sin jugadores registrados", cat: "-", amarilla: "-", roja: "-" }],
        cuerpoTecnico: [{ cargo: "-", nombre: "Sin cuerpo técnico registrado" }],
        calendario: [{ j: "-", fecha: "Por definir", hora: "-", local: "", res: "-", visita: "" }]
    };

    // Plantilla
    const tbodyPlantilla = document.getElementById('plantilla-cuerpo');
    if (tbodyPlantilla) {
        tbodyPlantilla.innerHTML = "";
        const listaJugadores = datosDelEquipo.plantilla.length > 0
            ? datosDelEquipo.plantilla
            : [{ num: "-", pos: "-", nombre: "Sin jugadores registrados", cat: "-", amarilla: "-", roja: "-" }];

        listaJugadores.forEach(j => {
            const esValido = (j.num !== "-" && j.nombre !== "Sin jugadores registrados");
            const filaClass = esValido ? 'class="fila-jugador-click"' : '';
            const nombreHtml = esValido 
                ? `<span class="nombre-jugador-link">${j.nombre} <i class="" title="Ver credencial"></i></span>`
                : j.nombre;

            tbodyPlantilla.innerHTML += `
                <tr ${filaClass} 
                    data-num="${j.num}" 
                    data-nombre="${j.nombre}" 
                    data-edad="${j.pos}" 
                    data-cat="${j.cat}" 
                    data-amarilla="${j.amarilla || '-'}" 
                    data-roja="${j.roja || '-'}">
                    <td><strong>${j.num}</strong></td>
                    <td>${j.pos}</td>
                    <td>${nombreHtml}</td>
                    <td>${j.cat}</td>
                    <td>${j.amarilla || "-"}</td>
                    <td>${j.roja || "-"}</td>
                </tr>`;
        });
    }

    // Cuerpo Técnico
    const tbodyTecnico = document.getElementById('cuerpo-tecnico');
    if (tbodyTecnico) {
        tbodyTecnico.innerHTML = "";
        datosDelEquipo.cuerpoTecnico.forEach(ct => {
            tbodyTecnico.innerHTML += `
                <tr>
                    <td>${ct.cargo}</td>
                    <td>${ct.nombre}</td>
                </tr>`;
        });
    }

    // Calendario
    const tbodyCalendario = document.getElementById('calendario-cuerpo');
    if (tbodyCalendario) {
        tbodyCalendario.innerHTML = "";
        datosDelEquipo.calendario.forEach(p => {
            const imgLocal = p.local ? `<img src="${p.local}" width="25" height="25" style="object-fit: contain;" onerror="this.style.display='none'">` : '';
            const imgVisita = p.visita ? `<img src="${p.visita}" width="25" height="25" style="object-fit: contain;" onerror="this.style.display='none'">` : '';
            tbodyCalendario.innerHTML += `
                <tr>
                    <td>${p.j}</td>
                    <td>${p.fecha}</td>
                    <td>${p.hora}</td>
                    <td>${imgLocal}</td>
                    <td>${p.res}</td>
                    <td>${imgVisita}</td>
                </tr>`;
        });
    }

    // ==========================================
    // 7. GESTIÓN DEL MODAL DE CREDENCIAL E INFORMACIÓN
    // ==========================================
    const modal = document.getElementById("modal-credencial");
    const btnCerrar = document.getElementById("btn-cerrar-modal");
    const modalBody = document.getElementById("modal-credencial-contenido");
    const modalTitulo = document.getElementById("modal-titulo-jugador");

    function cerrarModal() {
        if (!modal) return;
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        if (modalBody) modalBody.innerHTML = "";
    }

    function abrirModalCredencial(num, nombre, edad, cat, amarilla, roja) {
        if (!modal || !modalBody || !modalTitulo) return;

        modalTitulo.innerHTML = `<i class="fas fa-id-card"></i> #${num} - Credencial de Jugador`;

        const rutaPng = `assets/credenciales/${num}.png`;
        const rutaJpg = `assets/credenciales/${num}.jpg`;

        const taBadge = (amarilla && amarilla !== "-") 
            ? `<span class="modal-badge-amarilla">${amarilla}</span>` 
            : `<span>-</span>`;

        const trBadge = (roja && roja !== "-") 
            ? `<span class="modal-badge-roja">${roja}</span>` 
            : `<span>-</span>`;

        modalBody.innerHTML = `
            <img src="${rutaPng}" alt="Credencial de ${nombre}" class="modal-credencial-img" 
                 onerror="if (!this.dataset.triedJpg) { this.dataset.triedJpg = true; this.src = '${rutaJpg}'; } else { this.style.display='none'; document.getElementById('credencial-fallback').style.display='block'; }">
            
            <div id="credencial-fallback" class="modal-credencial-fallback" style="display: none;">
                <i class="fas fa-user-circle" style="font-size: 3.5rem; color: #003366; margin-bottom: 10px;"></i>
                <p style="font-size: 0.82rem; color: #718096; margin: 0;">(Sin imagen registrada en <code>assets/credenciales/${num}.png</code>)</p>
            </div>

            <!-- FICHA DETALLADA DE INFORMACIÓN DEL JUGADOR -->
            <div class="modal-jugador-info-card">
                <div class="modal-jugador-nombre">${nombre}</div>
                <div class="modal-jugador-grid">
                    <div class="modal-stat-item">
                        <span class="modal-stat-label"><i class=""></i> Número</span>
                        <span class="modal-stat-valor">#${num}</span>
                    </div>
                    <div class="modal-stat-item">
                        <span class="modal-stat-label"><i class=""></i> Edad</span>
                        <span class="modal-stat-valor">${edad}</span>
                    </div>
                    <div class="modal-stat-item">
                        <span class="modal-stat-label"><i class=""></i> J. Jugados</span>
                        <span class="modal-stat-valor">${cat}</span>
                    </div>
                    <div class="modal-stat-item">
                        <span class="modal-stat-label"><i class=""></i> Tarjetas</span>
                        <span class="modal-stat-valor" style="display: inline-flex; gap: 6px; align-items: center;">
                            ${taBadge} ${trBadge}
                        </span>
                    </div>
                </div>
            </div>
        `;

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
    }

    if (tbodyPlantilla) {
        tbodyPlantilla.addEventListener("click", (e) => {
            const fila = e.target.closest("tr.fila-jugador-click");
            if (!fila) return;

            const num = fila.getAttribute("data-num");
            const nombre = fila.getAttribute("data-nombre");
            const edad = fila.getAttribute("data-edad");
            const cat = fila.getAttribute("data-cat");
            const amarilla = fila.getAttribute("data-amarilla");
            const roja = fila.getAttribute("data-roja");

            if (num && num !== "-") {
                abrirModalCredencial(num, nombre, edad, cat, amarilla, roja);
            }
        });
    }

    if (btnCerrar) {
        btnCerrar.addEventListener("click", cerrarModal);
    }
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                cerrarModal();
            }
        });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && modal.classList.contains("active")) {
            cerrarModal();
        }
    });
});