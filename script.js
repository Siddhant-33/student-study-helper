function answerQuestion() {
  let q = document.getElementById("question").value.toLowerCase();
  let response = "";

  if (q.includes("newton")) {
    response = "Newton's First Law: An object remains at rest or motion unless acted upon.";
  } 
  else if (q.includes("pythagoras")) {
    response = "Pythagoras Theorem: a² + b² = c²";
  }
  else {
    response = "Sorry, answer not available yet.";
  }

  document.getElementById("answer").innerText = response;
}
