import express from "express";
import cookieParser
  from "cookie-parser";
import noteRoutes from "./modules/notes/note.routes.js";
import errorMiddleware from "./common/middleware/error.middleware.js";
import { authMiddleware } from "./common/middleware/auth.middleware.js";
import authRoutes from "./modules/auth/auth.route.js";
import { apiLimiter } from "./common/middleware/rateLimit.middleware.js";


class App {
    constructor() {
        this.app = express();

        this.initializeMiddlewares();
        this.initializeRoutes();
        this.initializeErrorHandling();
    }

    initializeMiddlewares() {
        this.app.use(express.json());
        this.app.use(cookieParser()); 
        this.app.use(apiLimiter);
    }

    initializeRoutes() {
        this.app.use("/api/v1/auth", authRoutes);  
        this.app.use("/api/v1/notes", authMiddleware, noteRoutes);
    }

 
    initializeErrorHandling(){
        this.app.use(errorMiddleware);
    }


    getApp() {
        return this.app;
    }
}

export default App;