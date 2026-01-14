export const adminWelcome = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Admin",
  });
};
