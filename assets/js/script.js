function updatetimedate(){
    const now = new Date()
    const timedateelement = document.getElementById("datetime")
    timedateelement.textContent = now.toLocaleString();
}

updatetimedate();
setInterval(updatetimedate, 1000)