

window.addEventListener("load",check);

function check(){
    const stat= document.getElementById("stat");
    const stat1= document.getElementById("stat1");
    const stat2= document.getElementById("stat2");

    stat.textContent ="checking....";

    if (navigator.onLine){
         
    }
    else{
        stat.textContent = "Disconnected.......";
        stat1.textContent="....."
        stat2.textContent="......."

    }


}