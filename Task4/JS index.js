function updateDateTime() {
    var now = new Date();
    var date = now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    var time = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    document.getElementById('datetime').innerHTML = 'Current Date: ' + date + ', Time: ' + time;
}

// Update the time every second
setInterval(updateDateTime, 1000);

// Initial call to display the time immediately
updateDateTime();