// Callbacks
function loadScript(src, Callback) {
  var script = document.createElement("script");
  script.src = src;
  script.onload = function () {
    console.log("Loadedscript with SRC: " + src);
    Callback(null, src);
  };
  script.onerror = function () {
    console.log("Error loading script with SRC: " + src);
    Callback(new Error("Src got some error"));
  };
  document.body.append(script);
}

function hello(error, src) {
  if (error) {
    console.log(error);
    return;
  }
  alert("Hello world" + src);
}

// function goodMorning(error, src) {
//   if (error) {
//     console.log(error);
//     sendEmergencyMessageToCeo();
//     return;
//   }
//   alert("goodMorninig" + src);
// }
loadScript(
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js",
  function goodMorning(error, src) {
    if (error) {
      console.log(error);
      sendEmergencyMessageToCeo();
      return;
    }
    loadScript(
      "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap2.bundle.min.js",
      function goodMorning(error, src) {
        if (error) {
          console.log(error);
          sendEmergencyMessageToCeo();
          return;
        }
        loadScript(
          "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap2.bundle.min.js",
          function goodMorning(error, src) {}
        );
      }
    );
  }
);
