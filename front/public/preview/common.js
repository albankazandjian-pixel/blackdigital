function findGetParameter(parameterName) {
    var result = null,
        tmp = [];
    location.search
        .substr(1)
        .split("&")
        .forEach(function (item) {
            tmp = item.split("=");
            if (tmp[0] === parameterName) result = decodeURIComponent(tmp[1]);
        });
    return result;
}

window.addEventListener('DOMContentLoaded', (event) => {
    var title = findGetParameter('title');
    document.body.style.cursor = "pointer";
    document.body.innerHTML = document.body.innerHTML.replace('%%TITLE%%', title);
    document.body.style.visibility = 'visible';
});

