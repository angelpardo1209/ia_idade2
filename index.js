function verificar() {
    let data = new Date()
    let ano = data.getFullYear()
    let fano = document.getElementById("txtano")
    let res = document.querySelector("div#result")
    let img = document.getElementById("img")

    if (fano.value.length == 0 || Number(fano.value) > ano){
        alert("[ERROR] verifique os dados digitado")
    } else {
        let fsex = document.getElementsByName("radsex")
        let idade = ano - Number(fano.value)
        let gender = ""
        if (fsex[0].checked){
            gender = "masculino"
            if(idade >= 0 && idade < 10){
                img.src = "pexels-sam-clickx-24038849-13277041 (1).jpg"
                }else if(idade >= 10 && idade <= 15){
                    img.src = "pexels-juanico-3492100.jpg"
                }else if(idade >= 16 && idade <=22 ){
                    img.src = "pexels-cottonbro-10505648.jpg"
                }else if(idade >= 23 && idade <=50 ){
                    img.src = "pexels-ralph-rabago-3214779 (1).jpg"
                }else if(idade >= 51 && idade <=80 ){
                    img.src = "pexels-thgusstavo-2774292 (1).jpg"
                }else if(idade >= 81 && idade <= 100){
                    img.src = "pexels-serkangoktay-64385.jpg"
                }else{
                    img.src = "pexels-pavel-danilyuk-7317678.jpg"
                }
        } else if(fsex[1].checked){
            gender = "feminino"
            if(idade >= 0 && idade <= 10){
                img.src = "pexels-itfeelslikefilm-774091.jpg"
            }else if(idade >= 11 && idade <= 16){
                img.src = "pexels-trinitykubassek-246807.jpg"
            }else if(idade >= 17 && idade <= 24){
                img.src = "pexels-peterdanthy-33995793.jpg"
            }else if(idade >= 25 && idade <= 50){
                img.src = "pexels-chermitove-28538814.jpg"
            }else if(idade >= 51 && idade <= 80){
                img.src = "pexels-anastasia-shuraeva-5704858.jpg"
            }else if(idade >= 81 && idade <= 100){
                img.src = "pexels-daliladalprat-2035502.jpg"
            }else{
                img.src = "pexels-pavel-danilyuk-7317678.jpg"
            }

        }
        res.style.textAlign = "center"
        res.innerHTML = `seu sexo é ${gender} e vc tem ${idade} anos`
        res.appendChild(img)
        
    }
}