
import mongoose from "mongoose";
import dns from "dns";

// Some Windows/network DNS setups fail SRV lookups for mongodb+srv.
// Point Node's resolver at public DNS so mongodb+srv works reliably.
try {
  const resolver = new dns.Resolver({ timeout: 3000, tries: 2 });
  resolver.setServers(["8.8.8.8", "1.1.1.1"]);
  resolver.resolveSrv("_mongodb._tcp.cluster0.n3jl2o4.mongodb.net", (err) => {
    if (err) {
      console.warn("Public DNS SRV check failed, keeping system resolver:", err.code);
    } else {
      dns.setServers && dns.setServers(["8.8.8.8", "1.1.1.1"]);
      dns.setDefaultResultOrder("ipv4first");
      console.log("DNS: using 8.8.8.8/1.1.1.1 for mongodb+srv resolution");
    }
  });
} catch {
  // ignore — system resolver will be used
}

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
