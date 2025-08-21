function startTimer(duration: number, label: string, next?: () => void){
    let remaining = duration;

console.log(`--- ${label} スタート！ ---`);

const interval = setInterval(() =>{
    console.log(`${label} 残り: ${remaining}秒`);
    remaining--;

    if(remaining < 0) {
        clearInterval(interval);
        console.log(` ${label} 終了だぜ、お疲れ様(-ω-)/`);
        if(next) next();
    }
   },1000); //1000ms = 一秒のこと
}
//セット数と秒数 を配列で管理するんだぁ
const sets = [
    {label: "作業", duration:5},
    {label: "休憩", duration:3},
    {label: "作業", duration:5},
    {label: "休憩", duration:3},
    {label: "作業", duration:5},
    {label: "休憩", duration:3},
    {label: "作業", duration:5},
    {label: "休憩", duration:3},
];

//再起関数ってなんだぁ
function runSets(index = 0) {
    if(index >= sets.length){
        console.log("4セット終了だぜ。ぽもどろ終了(^^)v");
        return;
    }
const set = sets[index];
if(!set) return;
startTimer(set.duration, set.label, () => runSets(index + 1));
}

//startTimer(5, "作業時間", () => {
   // startTimer(3, "休憩時間", () => {
     //   console.log("一セット終了('Д')");
   // });
// });
runSets(); //だぜ！（？）