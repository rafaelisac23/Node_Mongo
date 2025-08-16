import { connect } from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const mongoConnect = async () => {
  try {
    console.log("Conectando ao mongo....");
    //primeiro parametro e a url de conexão
    await connect(process.env.MONGO_URL as string);
  } catch (err) {
    console.log("Erro Conexão MongoDB:", err);
  }
};
