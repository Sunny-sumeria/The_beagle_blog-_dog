// Simple interaction to log when a link is clicked
document.querySelectorAll('.link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        alert("This would link to more information about Beagles!");
    });
});