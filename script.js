function checkRoom1() {
    const input = document.getElementById("password").value;
    if (input === "open123") {
      alert("🥳 Well done! Room 2 unlocked ...");
      window.location.href = "room.html"; 
    } else {
      alert("❌Oops! Wrong answer. Give it another go!");
    }
  }
  function checkUserQuestion() {
    const question = document.getElementById("userQuestion").value;
    const userAnswer = parseFloat(document.getElementById("userAnswer").value);
  
    try {
      const correctAnswer = eval(question);
  
      if (userAnswer === correctAnswer) {
        alert("🥳Well done, genius!");
      } else {
        alert("❌ That’s not it. Try once more!");
      }
    } catch (error) {
      alert("⚠ Invalid question. Please enter a valid math expression.");
    }
  }
