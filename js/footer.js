const footerUrl = new URL(
    "../html/components/footer.html",
    document.currentScript.src
);


fetch(footerUrl)
    .then(response => {
     if (!response.ok) {
     throw new Error("Failed to load footer");
  }
return response.text();
    })
 .then(data => {
  document.body.insertAdjacentHTML("beforeend", data);
    })
    .catch(error => {
        console.error("Footer error:", error);
    });
/*This Js file is made to connect the footer.html in a simpler way by loading  footer.html to the other html pages  */