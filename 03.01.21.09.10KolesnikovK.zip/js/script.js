function ghb(N){
    K="бит";
    if (N>8) {
        N=N/8;
        K="Байт";
    }
    if (N>1024) {
        N=N/1024;
        K="КБайт";
    }
    if (N>1024) {
        N=N/1024
        K="Мегабайт"
    }
    if (N>1024) {
        N=N/1024
        K="Гигабайт"
    }
    if (N>1024) {
        N=N/1024
        K="Терабайт"
    }
    if (N>1024) {
        N=N/1024
        K="Петабайт"
    }
    if (N>1024) {
        N=N/1024
        K="Эксабайт"
    }
    return N.toFixed(2)+" "+K;
}
function f1(){
    console.log(ghb(text1.value));
    d3.innerHTML = (ghb(text1.value));

}