function toggleTheme() {
    let htmlElement = document.documentElement;
    let theme = localStorage.getItem("theme");
    if (theme === "light") {
        localStorage.setItem("theme", "dark");
        htmlElement.setAttribute("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
        htmlElement.setAttribute("theme", "light");
    }
}

document.getElementById("switchThinColorDefault").addEventListener("click", toggleTheme);

(function() {
    let htmlElement = document.documentElement;
    let theme = localStorage.getItem("theme");
    var bSwitch = document.getElementById("switchThinColorDefault");
    if (theme === "light") {
        bSwitch.checked = false;
        htmlElement.setAttribute("theme", "light");
    } else {
        bSwitch.checked = true;
        htmlElement.setAttribute("theme", "dark");
    }

    var allTabLinks = document.querySelectorAll('div.tabs li > a[href]');
    allTabLinks.forEach(elem => {elem.addEventListener("click", toggleTab)});
    
    /**
     * This function toggles the container and adjusts tabulation styles
     * @param {Event} e 
     */
    function toggleTab(e) {
        var tab = e.target;
        var li = tab.parentNode;
        allTabLinks.forEach(elem => elem.parentNode.classList.remove('is-active'));
        li.classList.add("is-active");
        var container = document.getElementById(li.getAttribute('aria-controls'));
        var allTabContainers = document.querySelectorAll('.wc-tab');
        allTabContainers.forEach(elem => {elem.classList.remove('is-active'); elem.classList.add('is-hidden');});
        container.classList.add('is-active');
        container.classList.remove('is-hidden');
    }

    document.addEventListener('DOMContentLoaded', () => {

        // Get all "navbar-burger" elements
        const $navbarBurgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);
      
        // Check if there are any navbar burgers
        if ($navbarBurgers.length > 0) {
      
          // Add a click event on each of them
          $navbarBurgers.forEach( el => {
            el.addEventListener('click', () => {
      
              // Get the target from the "data-target" attribute
              const target = el.dataset.target;
              const $target = document.getElementById(target);
      
              // Toggle the "is-active" class on both the "navbar-burger" and the "navbar-menu"
              el.classList.toggle('is-active');
              $target.classList.toggle('is-active');
      
            });
          });
        }
      
      });

    var anchorHash = window.location.href.toString();
    if( anchorHash.lastIndexOf('#') != -1 ) {
        anchorHash = anchorHash.substr(anchorHash.lastIndexOf('#'));
        var link = document.querySelectorAll('a[href="'+ anchorHash +'"]');
        if( link.length > 0 ) {
            link.forEach(element => element.click());
        }
    } else {
        var link = document.querySelectorAll('a[href="#tab-description"]');
        if( link.length > 0 ) {
            link.forEach(element => element.click());
        }
    }
 })();