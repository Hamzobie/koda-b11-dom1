const conversion = document.getElementById("conversion")
const result = document.getElementById("result")
const data = []

        conversion.addEventListener("submit", function(event){
            const celcius = document.createElement("p")
            const kelvin = document.createElement("p")
            const rheamur = document.createElement("p")
            const fahrenheit = document.createElement("p")
            const divResult = document.createElement("div")
            const h3 = document.createElement("h3")
            h3.textContent = "\nHasil Konversi"
            event.preventDefault()
            const celciusInput = parseInt(event.target.celcius.value)
            if(Number.isNaN(celciusInput)){
                window.alert("Mohon masukan angka")
                event.target.celcius.value = ""
            }else{
                data.push(celciusInput)
                data.forEach((val)=>{
                    const kelvinOut = val + 273
                    const rheamurOut = 4/5 * val
                    const fahrenheitOut = (val*9/5)+32
                    celcius.textContent = "Suhu cescius : "+ val
                    kelvin.textContent = "Suhu Kelvin : "+kelvinOut
                    rheamur.textContent = "Suhu Rheamur : "+rheamurOut
                    fahrenheit.textContent = "Suhu Fahrenheit : "+fahrenheitOut
                    divResult.append(h3, celcius, kelvin, rheamur, fahrenheit)
                    result.prepend(divResult)
                })
                event.target.celcius.value = ""
            }
        })