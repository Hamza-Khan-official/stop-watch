var msecDisplay = document.getElementById('msec');
var secDisplay = document.getElementById('sec');
var minDisplay = document.getElementById('min');
var hourDisplay = document.getElementById('hour');

var msec = 0;
var sec = 0;
var min = 0;
var hour = 0;

var timer = false;

function start() {
    timer = true;
    stopwatch();
}

function stop() {
    timer = false;
}

function reset() {
    timer = false;
    msec = 0;
    sec = 0;
    min = 0;
    hour = 0;

    msecDisplay.innerHTML = "00";
    secDisplay.innerHTML = "00";
    minDisplay.innerHTML = "00";
    hourDisplay.innerHTML = "00";
}

function stopwatch() {
    if (timer) {
        msec++;

        if (msec == 100) {
            sec++;
            msec = 0;
        }
        if (sec == 60) {
            min++;
            sec = 0;
        }
        if (min == 60) {
            hour++;
            min = 0;
        }

        msecDisplay.innerHTML = msec;
        secDisplay.innerHTML = sec;
        minDisplay.innerHTML = min;
        hourDisplay.innerHTML = hour;

        setTimeout(stopwatch, 10);
    }
}
