export const healthCheck = (req, res) => {
  return res.status(200).send("Health Check, coming from server");
};
