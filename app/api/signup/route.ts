import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    console.log({ email, password });
    const dbConn = await connectDB();
    const userExists = await User.findOne({ email });
    if (userExists)
      return Response.json({ error: "User already exists" }, { status: 400 });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ email, password: hashedPassword });

    return Response.json({ message: "User created", user: newUser });
  } catch (err: any) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
