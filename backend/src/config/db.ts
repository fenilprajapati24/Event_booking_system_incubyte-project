import mongoose from "mongoose";

function disableRetryableWrites(uri: string): string {
  const queryIndex = uri.indexOf("?");
  const baseUri = queryIndex === -1 ? uri : uri.slice(0, queryIndex);
  const options = new URLSearchParams(queryIndex === -1 ? "" : uri.slice(queryIndex + 1));

  const retryWriteKeys = Array.from(options.keys()).filter((key) => key.toLowerCase() === "retrywrites");
  retryWriteKeys.forEach((key) => options.delete(key));
  options.set("retryWrites", "false");

  return `${baseUri}?${options.toString()}`;
}

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing in environment variables");
  await mongoose.connect(disableRetryableWrites(uri), { retryWrites: false });
  console.log("MongoDB connected (retryWrites=false)");
}
