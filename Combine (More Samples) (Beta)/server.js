// Function to load and display XML data
function loadXML() {
    var xmlhttp = new XMLHttpRequest();
    xmlhttp.onreadystatechange = function () {
        if (this.readyState === 4 && this.status === 200) {
            parseXML(this);
        }
    };
    xmlhttp.open("GET", "data.xml", true);
    xmlhttp.send();
}

// Function to parse and display XML data in the table
function parseXML(xml) {
    var xmlDoc = xml.responseXML;
    var information = xmlDoc.getElementsByTagName("information");


    for (var i = 0; i < information.length; i++) {


            var title = information[i].getElementsByTagName("title")[0].textContent;
            var content = information[i].getElementsByTagName("content")[0].textContent;
            var keyword = information[i].getElementsByTagName("keyword")[0].textContent;
            var summary = information[i].getElementsByTagName("summary")[0].textContent;

        document.querySelector(".notetitle").innerHTML = title;
        document.querySelector(".notecontent").innerHTML = content;
        document.querySelector(".notekeyword").innerHTML = keyword;
        document.querySelector(".notesummary").innerHTML = summary;

        const sourceDiv = document.querySelector(".cornellnotesdoc");

        const clone = sourceDiv.cloneNode(true);

        const targetContainer = document.querySelector(".newmain");
            targetContainer.appendChild(clone);
}
}

// Load XML data when the page loads
window.onload = loadXML;
