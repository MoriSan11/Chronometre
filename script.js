chrono = document.getElementById("rslt")
        function Formatter(cpt) {
            h = 0
            min = 0
            s = 0
            h = Math.floor(cpt / 3600)
            s = cpt - (h * 3600)
            min = Math.floor(s / 60)
            s = s - (min * 60)

            return String(h).padStart(2, "0") + ":" + String(min).padStart(2, "0") + ":" + String(s).padStart(2, "0")
        }
        cpt = 0
        function afficher_chrono() {
            cpt++
            chrono.innerText = Formatter(cpt)
        }


        btn_start = document.getElementById("start")
        btn_lap = document.getElementById("lap")


        btn_start.addEventListener("click", function () {
            if (btn_start.value === "Start") {
                c1 = setInterval(afficher_chrono, 1000)
                btn_start.value = "Stop"
                btn_lap.value = "Lap"
            }
            else if (btn_start.value == "Stop") {
                clearInterval(c1)
                btn_start.value = "Start"
                btn_lap.value = "Refresh"
            }
        })


        btn_lap.addEventListener("click", function () {
            if (btn_lap.value == "Refresh") {
                chrono.innerText = "00:00:00"
                cpt = 0
                document.getElementById("list_lap").innerHTML = ""
            }
            else {
                lap = 0
                lap = chrono.innerText
                document.getElementById("list_lap").innerHTML += "<li>" + lap + "</li>"
            }
        })