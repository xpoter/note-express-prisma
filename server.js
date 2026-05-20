import App from "./src/app.js";
import "dotenv/config";

const PORT = process.env.PORT || 3000;

const appInstance = new App();

const app = appInstance.getApp();

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});