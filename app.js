// 1-masala
// function tanaVazniIndeksi(vazn, boy) {
//     if (typeof vazn !== "number" || typeof boy !== "number") {
//         throw "siz vazn va boyni sonlarda berishingiz kerak"
//     } else {
//         const TVI = vazn / boy ** 2

//         if (TVI <= 18.5) {
//             return "vazn yetishmasligi"
//         } else if (TVI >= 18.5 && TVI <= 24.9) {
//             return "normal vazn"
//         } else if (TVI >= 25.0 && TVI <= 29.9) {
//             return "ortiqcha vazn"
//         } else {
//             return "semilzik"
//         }
//     }

// }
// console.log(tanaVazniIndeksi(75, 1.8));

// 2-masala
// const cinemaTicket = function (yosh, seansVaqti) {
//     let seansdagivaqt = seansVaqti.toLowerCase()
//     if (yosh <= 12) {
//         if (seansdagivaqt === "kunduzi") {
//             return `15.000 so'm`
//         } else if (seansdagivaqt === 'kechasi') {
//             return `25.000 so'm`
//         } else {
//             return "bunday seansdagi vaqt yuq"
//         }
//     } else if (yosh >= 60) {
//         return "20.000 so'm"
//     } else if (yosh >= 13) {
//         if (seansdagivaqt === "kunduzi") {
//             return `30.000 so'm`
//         } else if (seansdagivaqt === "kechasi") {
//             return `50.000 so'm`
//         } else {
//             return "bunday seans mavjud emas"
//         }
//     }
// }

// console.log(cinemaTicket(10, "kunduzi"));


// 3
// const kitobTavsiyasi = (yosh, kayfiyat) => {
//     if (yosh < 16) {
//         if (kayfiyat.toLowerCase() === "sarguzasht") {
//             return "Sarguzashtli ertaklar"
//         } else if (kayfiyat.toLowerCase() === "ilm-fan") {
//             return "Bolalar ensiklopediyasi"
//         } else {
//             return "bunday janrdagi kitob mavjud emas"
//         }
//     } else {
//         if (kayfiyat.toLowerCase() === 'sarguzasht') {
//             return "Detektiv yoki Fantastika"
//         } else if (kayfiyat.toLowerCase() === "ilm-fan"){
//             return "Ilmiy-ommabop adabiyotlar"
//         } else if (kayfiyat.toLowerCase() === "Ishqiy romanlar") {
//             return "18+ p**no kitoblar ammo qisqa metrajli filmlar emas"
//         } else {
//             return "bunday janrli kitiblar yuq"
//         }
//     }
// }
// console.log(kitobTavsiyasi(16, "sarguzasht"));

// 4
// function kreditTahlili(yosh, daromad, oylikTolov, qarzBormi) {

//     let oylikDaromadX3 = (daromad / oylikTolov) >= 3

//     if (qarzBormi === true || qarzBormi === false) {
//         if ((yosh >= 21 && yosh <= 60) && oylikDaromadX3 && !qarzBormi) {
//             return "kredit tasdiqlandi"
//         } else {
//             return "uka sani nimadiring neto boru boda turilab ke keyin buladi kredit"
//         }
//     } else {
//         return "narmalne suz yoz qarzbormiga true yoki false quy dalbayob"
//     }
// }

// console.log(kreditTahlili(25, 9000000, 2000000, false));

// 5 chala
// function burchniAniqlash(kun, oy) {
//     if (typeof kun === "number" && typeof oy === "string") {
//         if ()
//     } else {
//         throw "kun sonlarda oy esa harflarda kiritilishi kerak ex:mart, aprel"
//     }
// }

// 6
// function jarimaHisobi(tezlik, limit, maktabHududi) {
//     const oshganQism = tezlik - limit

//     if (oshganQism < 0) {
//         return "natija: jarima yuq"
//     } else if (oshganQism >= 1 && oshganQism <= 20) {
//         return `natija: ${maktabHududi ? 340000 * 2 : 340000}`
//     } else if (oshganQism >= 21 && oshganQism <= 40) {
//         return `natija: ${maktabHududi ? 1700000 * 2 : 1700000}`
//     } else{
//         return `natija: ${maktabHududi ? 3400000 * 2 : 3400000}`
//     }
// }

// console.log(jarimaHisobi(75, 50, false));

// 7
// function aqlliUy(vaqt, harakatSoni) {
//     if ((vaqt.toLowerCase() === "kechasi" || vaqt.toLowerCase() === "kunduzi") && (harakatSoni === true || harakatSoni === false)) {
//         if (vaqt.toLowerCase() === "kechasi" && harakatSoni === true) {
//             return "Chiroqni yoqish, isitgichni normal rejimga qo'yish"
//         } else if (vaqt.toLowerCase() === "kechasi" && harakatSoni === false) {
//             return "Barcha chiroqlarni o'chirish, isitgichni energiya tejash rejimiga qo'yish"
//         } else if (vaqt.toLowerCase() === "kunduzi") {
//             return "Chiroqlarni o'chirish"
//         }
//     } else {
//         return "iltimos vaqt va haraktsonini turi kiriting"
//     }
// }

// console.log((aqlliUy("Kunduzi", true)));


// 8
// function gpaHisoblash(ball) {
//     let GPANumber = 0
//     let GPALetter = ""
//     if (typeof ball !== "number") {
//         throw "ball sonlarda kiritlishi shart"
//     } else {

//         if (ball >= 90 && ball <= 100) {
//             GPALetter = "A"
//             GPANumber = 4.0
//         } else if (ball >= 80 && ball <= 89) {
//             GPANumber = 3.0
//             GPALetter = "B"
//         } else if (ball >= 70 && ball <= 79) {
//             GPANumber = 2.0
//             GPALetter = "C"
//         } else if (ball >= 60 && ball <= 69) { // 69 netoda shu boru
//             GPANumber = 1.0
//             GPALetter = "D"
//         } else {
//             GPALetter = "F"
//             GPANumber = 0.0
//         }
//     }

//     return `GPA: ${GPANumber} (${GPALetter})`
// }

// console.log(gpaHisoblash(100));

// 9
// const tarifTavsiyasi = (tarif, isStudent) => {
//     if (typeof tarif !== "string") {
//         throw "tariflar odatda harflarda beriladi"
//     } else {
//         if (tarif.toLowerCase() === "muloqot") {
//             return `${isStudent ? 21000 : 30000} so'm`
//         } else if (tarif.toLowerCase() === "internet") {
//             return `${isStudent ? 35000 : 50000} so'm`
//         } else if (tarif.toLowerCase() === "ikkalasi") {
//             return `${isStudent ? 49000 : 70000} so'm`
//         } else {
//             throw "bunday tarif turi bizda mavjud emas iltimos boshqa terin ex: muloqot,internet ikkalasi"
//         }
//     }
// }

// console.log(tarifTavsiyasi("asd", false));

// 10
// const yukJarimasi = (vazn, uzunlik, kenglik, balandlik) => {
//     if (typeof vazn === "number" && typeof uzunlik === "number" && typeof kenglik === "number" && typeof balandlik === "number") {

//         const oshganQism = vazn - 23
//         const yigindiOlcham = uzunlik + kenglik + balandlik

//         let jarimaKgUchun = 0
//         let olchamUchunJarima = 0

//         if (oshganQism > 0) {
//             jarimaKgUchun += oshganQism * 50000
//         }

//         if (yigindiOlcham > 158) {
//             olchamUchunJarima = 150000

//         }

//         return `jami jarima ${jarimaKgUchun + olchamUchunJarima}`
//     } else {
//         return "olchamlar odatda sonlarda beriladi"
//     }
// }

// console.log(yukJarimasi(25, 60, 50, 55));
