const navbarFun = () => {
    fetch("/components/navbar.html")
        .then(res => {
            if (!res.ok) throw new Error(res.status);
            
        })
}