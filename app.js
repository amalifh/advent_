fetch("links.json")
    .then(response => response.json())
    .then(data => {
        console.log(data);
    });
