import cors from "cors";
import "dotenv/config";
import express from "express";
import { errorHandler } from "./middlewares/error-handler";
import { authRouter } from "./routers/auth";
import { brandRouter } from "./routers/brand";
import { categoryRouter } from "./routers/category";
import { customerRouter } from "./routers/customer";
import { productRouter } from "./routers/product";
import { shopRouter } from "./routers/shop";
import { supplierRouter } from "./routers/supplier";
import { unitRouter } from "./routers/unit";
import { userRouter } from "./routers/user";

const PORT = process.env.PORT || 5000;
const app = express();
const baseUrl = "/api";

// Middleware
app.use(express.json());
app.use(cors());

// Routers
app.use(baseUrl, userRouter);
app.use(baseUrl, shopRouter);
app.use(baseUrl, customerRouter);
app.use(baseUrl, supplierRouter);
app.use(baseUrl, authRouter);
app.use(baseUrl, unitRouter);
app.use(baseUrl, categoryRouter);
app.use(baseUrl, productRouter);
app.use(baseUrl, brandRouter);

// Error handler
app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`🚀 Server Running http://localhost:${PORT}`);
});
