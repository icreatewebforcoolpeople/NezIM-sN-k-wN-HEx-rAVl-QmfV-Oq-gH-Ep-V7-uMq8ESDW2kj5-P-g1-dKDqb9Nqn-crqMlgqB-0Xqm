window.onload = function () {
    var canvas = document.getElementById("canvas1"),
        context = canvas1.getContext("2d"),
        width = canvas1.width = window.innerWidth,
        height = canvas1.height = window.innerHeight;

        

    for (var i = 0; i < 30; i += 1) {
        var randomW = Math.random() * width,
            randomH = Math.random() * height;
            


        context.beginPath();
        context.moveTo(randomW, 0);
        context.lineTo(randomW, randomH);
        context.strokeStyle = "rgb(17, 133, 165)";
        context.lineWidth = "1500";
        context.stroke();
        context.beginPath();
        context.font = "300px ArialNarrow";
        context.fillStyle = "white";
        context.fillText(":~)", randomW, randomH + 15);
        context.fillText(":)", randomW, randomH + 60);
    };

    var canvas2 = document.getElementById("canvas2"),
        contex = canvas2.getContext("2d"),
        width = canvas2.width = 221,
        height = canvas2.height = 221; //2210?
    
    var randomR = Math.random() * 256,
        randomG = Math.random() * 256,
        randomB = Math.random() * 256;
        rRgb = "rgb" + ("(" + randomR + "," + randomG + "," + randomB + ")")

    for (var i = 0; i < 25; i += 1) {
        contex.beginPath();
        contex.moveTo(Math.random() * width, Math.random() * height);
        contex.lineTo(Math.random() * width, Math.random() * height);
        contex.strokeStyle = rRgb;
        contex.lineWidth = "5";
        contex.stroke();
    };

    var randomR1 = Math.random() * 256,
        randomG1 = Math.random() * 256,
        randomB1 = Math.random() * 256;
        rRgb1 = "rgb" + ("(" + randomR1 + "," + randomG1 + "," + randomB1 + ")")

    var canvas3 = document.getElementById("canvas3"),
        conte = canvas3.getContext("2d"),
        width = canvas3.width = 221,
        height = canvas3.height = 221; //2210?

    for (var i = 0; i < 5; i += 1) {
        conte.beginPath();
        conte.moveTo(Math.random() * width, Math.random() * height);
        conte.lineTo(Math.random() * width, Math.random() * height);
        conte.strokeStyle = rRgb1;
        conte.lineWidth = "36";
        conte.stroke();
    };

    var randomR2 = Math.random() * 256,
        randomG2 = Math.random() * 256,
        randomB2 = Math.random() * 256;
        rRgb2 = "rgb" + ("(" + randomR2 + "," + randomG2 + "," + randomB2 + ")")

    var canvas4 = document.getElementById("canvas4"),
        cont = canvas4.getContext("2d"),
        width = canvas4.width = 221,
        height = canvas4.height = 221; //2210?

    for (var i = 0; i < 5; i += 1) {
        cont.beginPath();
        cont.moveTo(Math.random() * width, Math.random() * height);
        cont.lineTo(Math.random() * width, Math.random() * height);
        cont.strokeStyle = rRgb2;
        cont.lineWidth = "210";
        cont.stroke();
    };

    var randomR3 = Math.random() * 256,
        randomG3 = Math.random() * 256,
        randomB3 = Math.random() * 256;
        rRgb3 = "rgb" + ("(" + randomR3 + "," + randomG3 + "," + randomB3 + ")")

    var canvas5 = document.getElementById("canvas5"),
        con = canvas5.getContext("2d"),
        width = canvas5.width = 221,
        height = canvas5.height = 221; //2210?

    for (var i = 0; i < 5; i += 1) {
        con.beginPath();
        con.moveTo(Math.random() * width, Math.random() * height);
        con.lineTo(Math.random() * width, Math.random() * height);
        con.strokeStyle = rRgb3;
        con.lineWidth = "1000";
        con.stroke();
    };

    var randomR4 = Math.random() * 256,
        randomG4 = Math.random() * 256,
        randomB4 = Math.random() * 256;
        rRgb4 = "rgb" + ("(" + randomR4 + "," + randomG4 + "," + randomB4 + ")")

    var canvas6 = document.getElementById("canvas6"),
        co = canvas6.getContext("2d"),
        width = canvas6.width = 221,
        height = canvas6.height = 221; //2210?

    for (var i = 0; i < 5; i += 1) {
        co.beginPath();
        co.moveTo(Math.random() * width, Math.random() * height);
        co.lineTo(Math.random() * width, Math.random() * height);
        co.strokeStyle = rRgb4;
        co.lineWidth = "96";
        co.stroke();
    };

    var randomR5 = Math.random() * 256,
        randomG5 = Math.random() * 256,
        randomB5 = Math.random() * 256;
        rRgb5 = "rgb" + ("(" + randomR5 + "," + randomG5 + "," + randomB5 + ")")

    var canvas7 = document.getElementById("canvas7"),
        c = canvas7.getContext("2d"),
        width = canvas7.width = 221,
        height = canvas7.height = 221; //2210?

    for (var i = 0; i < 5; i += 1) {
        c.beginPath();
        c.moveTo(Math.random() * width, Math.random() * height);
        c.lineTo(Math.random() * width, Math.random() * height);
        c.strokeStyle = rRgb5;
        c.lineWidth = "19";
        c.stroke();
    };

    var randomR6 = Math.random() * 256,
        randomG6 = Math.random() * 256,
        randomB6 = Math.random() * 256;
        rRgb6 = "rgb" + ("(" + randomR6 + "," + randomG6 + "," + randomB6 + ")")

    var canvas8 = document.getElementById("canvas8"),
        c1 = canvas8.getContext("2d"),
        width = canvas8.width = 221,
        height = canvas8.height = 221; //2210?

    for (var i = 0; i < 5; i += 1) {
        c1.beginPath();
        c1.moveTo(Math.random() * width, Math.random() * height);
        c1.lineTo(Math.random() * width, Math.random() * height);
        c1.strokeStyle = rRgb6;
        c1.lineWidth = "84";
        c1.stroke();
    };

    var randomR7 = Math.random() * 256,
        randomG7 = Math.random() * 256,
        randomB7 = Math.random() * 256;
        rRgb7 = "rgb" + ("(" + randomR7 + "," + randomG7 + "," + randomB7 + ")")

    var canvas9 = document.getElementById("canvas9"),
        c2 = canvas9.getContext("2d"),
        width = canvas9.width = 221,
        height = canvas9.height = 221; //2210?

    for (var i = 0; i < 5; i += 1) {
        c2.beginPath();
        c2.moveTo(Math.random() * width, Math.random() * height);
        c2.lineTo(Math.random() * width, Math.random() * height);
        c2.strokeStyle = rRgb7;
        c2.lineWidth = "17";
        c2.stroke();
    };

    var randomR8 = Math.random() * 256,
        randomG8 = Math.random() * 256,
        randomB8 = Math.random() * 256;
        rRgb8 = "rgb" + ("(" + randomR8 + "," + randomG8 + "," + randomB8 + ")")

    var canvas10 = document.getElementById("canvas10"),
        c3 = canvas10.getContext("2d"),
        width = canvas10.width = 221,
        height = canvas10.height = 221; //2210?

    for (var i = 0; i < 5; i += 1) {
        c3.beginPath();
        c3.moveTo(Math.random() * width, Math.random() * height);
        c3.lineTo(Math.random() * width, Math.random() * height);
        c3.strokeStyle = rRgb8;
        c3.lineWidth = "200";
        c3.stroke();
    };

    canvas2.addEventListener('click', function(event) {
    if (event.button === 0) {
        const imageURL = canvas2.toDataURL("image/png");

        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = "ThankYouForDownloadingFromOurStripe-yGallery.png";

        downloadLink.click();
    }
  });

  canvas3.addEventListener('click', function(event) {
    if (event.button === 0) {
        const imageURL = canvas3.toDataURL("image/png");

        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = "ThankYouForDownloadingFromOurStripe-yGallery.png";

        downloadLink.click();
    }
  });

  canvas4.addEventListener('click', function(event) {
    if (event.button === 0) {
        const imageURL = canvas4.toDataURL("image/png");

        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = "ThankYouForDownloadingFromOurStripe-yGallery.png";

        downloadLink.click();
    }
  });

  canvas5.addEventListener('click', function(event) {
    if (event.button === 0) {
        const imageURL = canvas5.toDataURL("image/png");

        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = "ThankYouForDownloadingFromOurStripe-yGallery.png";

        downloadLink.click();
    }
  });

  canvas6.addEventListener('click', function(event) {
    if (event.button === 0) {
        const imageURL = canvas6.toDataURL("image/png");

        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = "ThankYouForDownloadingFromOurStripe-yGallery.png";

        downloadLink.click();
    }
  });

  canvas7.addEventListener('click', function(event) {
    if (event.button === 0) {
        const imageURL = canvas7.toDataURL("image/png");

        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = "ThankYouForDownloadingFromOurStripe-yGallery.png";

        downloadLink.click();
    }
  });

  canvas8.addEventListener('click', function(event) {
    if (event.button === 0) {
        const imageURL = canvas8.toDataURL("image/png");

        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = "ThankYouForDownloadingFromOurStripe-yGallery.png";

        downloadLink.click();
    }
  });
  
  canvas9.addEventListener('click', function(event) {
    if (event.button === 0) {
        const imageURL = canvas9.toDataURL("image/png");

        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = "ThankYouForDownloadingFromOurStripe-yGallery.png";

        downloadLink.click();
    }
  });

  canvas10.addEventListener('click', function(event) {
    if (event.button === 0) {
        const imageURL = canvas10.toDataURL("image/png");

        const downloadLink = document.createElement("a");
        downloadLink.href = imageURL;
        downloadLink.download = "ThankYouForDownloadingFromOurStripe-yGallery.png";

        downloadLink.click();
    }
  });
}