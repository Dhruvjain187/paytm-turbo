// import { NextResponse } from "next/server"
// // import { PrismaClient } from "@repo/db/client";


// const client = new PrismaClient();

// export const GET = async () => {
//     await client.user.create({
//         data: {
//             email: "asd",
//             name: "adsads"
//         }
//     })
//     return NextResponse.json({
//         message: "hi there"
//     })
// }


import { NextResponse } from "next/server"
import db from "@repo/db/client";

// export const GET = async () => {
//     await db.user.create({
//         data: {
//             email: "asd",
//             name: "adsads",
//             number: "12424225",
//             "password": "skdjvb"
//         }
//     })
//     return NextResponse.json({
//         message: "hi there"
//     })
// }