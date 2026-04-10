function toggleCollapsible(id) {
    var container = document.getElementById(id);
    if (!container) return;
    
    // Toggle the 'collapsed' class
    if (container.className.indexOf(' collapsed') > -1) {
        container.className = container.className.replace(' collapsed', '');
    } else {
        container.className += ' collapsed';
    }
}
