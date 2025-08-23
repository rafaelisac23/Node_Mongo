import { Schema, model, connection, Model } from "mongoose";

type UserType = {
  email: string;
  age: number;
  interests: string[];
  name: {
    firstName: string;
    midName: string;
  };
};

//AQui sempre usar com maiusculo ->  aqui diz pro mongoose do jeito que eu queros
const schema = new Schema<UserType>({
  email: { type: String, required: true },
  age: { type: Number, required: true },
  interests: [String],
  name: {
    firstName: { type: String, required: true },
    midName: String,
  },
});

const modelName: string = "User";

//Verifica se o model ja existe se existir ele usa oq ja tem, se não ele cria
export default connection && connection.models[modelName]
  ? (connection.models[modelName] as Model<UserType>)
  : model<UserType>(modelName, schema);
