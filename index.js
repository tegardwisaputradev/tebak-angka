const inputNum = document.getElementById("inputNum");
const tebakanTerakhir = document.getElementById("tebakanTerakhir");
const jumlahTebakan = document.getElementById("jumlahTebakan");
const clue = document.getElementById("clue");
const submitBtn = document.getElementById("submitBtn");

const minNum = 1;
const maxNum = 100;
let angkaRandom = Math.floor(Math.random() * (maxNum - minNum)) + minNum;
console.log(angkaRandom);
let tebakan = 0;
let input;

function tebak(){
    input = inputNum.value;
    console.log(input);
    if(isNaN(input)){
        clue.textContent="Tolong Masukan Angka Yang valid!";
    }
    else if (input < minNum || input > maxNum){
        clue.textContent="Tolong Masukan Angka Yang valid!";
    }
    else{
        tebakan++;
        tebakanTerakhir.textContent = "Tebakan Terakhir: "+ input;
        jumlahTebakan.textContent = "Jumlah Tebakan: "+ tebakan;
        if(input < angkaRandom){
            clue.textContent="Angka Terlalu Kecil!";
        }
        else if(input > angkaRandom){
            clue.textContent="Angka Terlalu Besar!";
        }
        else {
            clue.textContent="Benar Angkanya adalah " + angkaRandom +", Memerlukan Anda " + tebakan + " Kali Kesempatan";
            submitBtn.style.backgroundColor = "#ff1a1aff";
            submitBtn.textContent = "Reset";
        }
    }


}

function reset(){
    angkaRandom = Math.floor(Math.random() * (maxNum - minNum)) + minNum;
    console.log(angkaRandom);
    tebakan = 0;
    input = 0;
    
}