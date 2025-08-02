//! ARAMA BUTONU

let aramaButton = document.querySelector("#searchBtn");
let aramaCubuk = document.querySelector(".aramaAlani");
let sepetButton = document.querySelector("#Sepet");
let yemekSepet = document.querySelector(".sepetKutusu");

aramaButton.addEventListener("click",function(){
    aramaCubuk.classList.toggle("active")
    document.addEventListener("click",function(e){
        if(!e.composedPath().includes(aramaButton) && !e.composedPath().includes(aramaCubuk)){
            aramaCubuk.classList.remove("active")
        }
    })
})

//! ARAMA BUTONU



//! SEPET 


sepetButton.addEventListener("click",function(){
    yemekSepet.classList.toggle("active")
    document.addEventListener("click",function(e){
        if(!e.composedPath().includes(sepetButton) && !e.composedPath().includes(yemekSepet )) {
            yemekSepet.classList.remove("active")
        }
    })
})








//! SEPET 