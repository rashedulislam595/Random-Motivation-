const motivation = ["What feels hard today will become your strength tomorrow.",
    "One day, you'll look back and be proud of how far you've come.",
    "The struggle you face now is building your future freedom.",
    "Compare yourself to who you were yesterday, not to others.",
    "Making mistakes means you're trying.",
    "Remote jobs aren't dreams — they're the result of skills.",
    "Consistency beats talent every time.",
    "What feels hard today will become your strength tomorrow."]

document.getElementById("motiv-btn").addEventListener("click", function () {
    const motivationTextFiled = document.getElementById("motiv-text-filed");
    
    // motivation list size
    const size = motivation.length;

    // random index
    const randSize = Math.floor(Math.random()*size);
    const text = motivation[randSize];

    // set motivation text form filed
    motivationTextFiled.innerText = text

})