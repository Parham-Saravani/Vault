import jsonwebtoken from "jsonwebtoken";

const generateToken = (uuid: string) => {
  const secretKey = process.env.SECRET_KEY;
  if (!secretKey) {
    throw new Error("SECRET_KEY is no defined");
  }
  return jsonwebtoken.sign({ uuid }, secretKey, { expiresIn: "7d" });
};

export default generateToken;
