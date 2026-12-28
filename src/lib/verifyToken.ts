import jsonwebtoken from "jsonwebtoken";

const verifyToken = (token: string) => {  
  const secretKey = process.env.SECRET_KEY;
  if (!secretKey) throw new Error("SECRET_KEY is not defined");
   
  const payload = jsonwebtoken.verify(token, secretKey);
  
  if (typeof payload === "string") {
    throw new Error("Invalid Payload");
  }
  return payload.uuid;
};
export default verifyToken;
