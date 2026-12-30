const navbarFun = () => {
    fetch("/components/navbar.html")
        .then(res => {
            if (!res.ok) throw new Error(res.status);
            return res.text();
        })
        .then(html => document.querySelector("#navbarID").innerHTML = html)
        .catch(err => console.error(err))
}

navbarFun();