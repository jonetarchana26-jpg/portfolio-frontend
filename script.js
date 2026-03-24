const form = document.getElementById("contactForm");
const status = document.getElementById("status");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      message: document.getElementById("message").value.trim()
    };

    // Basic validation
    if (!data.name || !data.email || !data.message) {
      status.innerText = "⚠️ Please fill all fields";
      return;
    }

    try {
      const res = await fetch("https://portfolio-backend-3ocm.onrender.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      // Check if response is OK
      if (!res.ok) {
        throw new Error("Server error");
      }

      const result = await res.json();

      status.innerText = result.message || "✅ Message sent!";
      form.reset();

    } catch (error) {
      console.error(error);
      status.innerText = "❌ Failed to send message";
    }
  });
} else {
  console.error("Form not found!");
}