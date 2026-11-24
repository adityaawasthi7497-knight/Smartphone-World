module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email"
    });
  }

  if (message.length > 1000) {
    return res.status(400).json({
      success: false,
      message: "Message is too long"
    });
  }

  return res.status(200).json({
    success: true,
    message: "Your message has been received!",
    data: {
      name: name,
      email: email
    }
  });
};
