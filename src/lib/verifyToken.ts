import jsonwebtoken from "jsonwebtoken";

const verifyToken = (token: string) => {
  const secretKey = process.env.SECRET_KEY;
  if (!secretKey) throw new Error("SECRET_KEY is not defined");

  return jsonwebtoken.verify(token, secretKey);
};
export default verifyToken;
