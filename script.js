function analyzeJob() {

  let text = document.getElementById("jobInput").value.toLowerCase();
  let score = 0;
  let warnings = [];

  // 🚨 1. Payment / Fee detection
  if (text.includes("registration fee") ||
      text.includes("training fee") ||
      text.includes("security deposit")) {
    score += 30;
    warnings.push("Payment request detected");
  }

  // 🚨 2. Unrealistic salary
  let salaryPattern = /₹\s?\d{4,}/g;
  if (salaryPattern.test(text)) {
    score += 20;
    warnings.push("Unusual salary pattern detected");
  }

  // 🚨 3. Gmail / free email
  if (text.includes("@gmail.com") ||
      text.includes("@yahoo.com")) {
    score += 15;
    warnings.push("Free email domain detected");
  }

  // 🚨 4. Urgency words
  let urgencyWords = ["urgent", "immediate", "limited seats", "apply now"];
  urgencyWords.forEach(word => {
    if (text.includes(word)) {
      score += 10;
      warnings.push("Urgency language detected");
    }
  });

  // 🚨 5. No company info
  if (!text.includes("company") &&
      !text.includes("pvt") &&
      !text.includes("ltd")) {
    score += 10;
    warnings.push("Missing company details");
  }

  // 📊 Risk Level
  let level = "";

  if (score <= 20) level = "🟢 Safe Job";
  else if (score <= 50) level = "🟡 Suspicious";
  else level = "🔴 High Risk Scam";

  // 🧾 Output
  document.getElementById("result").innerHTML = `
    <h3>Result</h3>
    <p><b>Risk Score:</b> ${score}/100</p>
    <p><b>Status:</b> ${level}</p>
    <p><b>Warnings:</b></p>
    <ul>
      ${warnings.map(w => `<li>${w}</li>`).join("")}
    </ul>
  `;
}