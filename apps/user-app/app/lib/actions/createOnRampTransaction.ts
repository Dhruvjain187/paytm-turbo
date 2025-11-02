"use server"

import prisma from "@repo/db/client"
import { getServerSession } from "next-auth"
import { authOptions } from "../auth"

export async function createOnRampTransaction(provider: string, amount: number) {
    const session = await getServerSession(authOptions);

    if (!session?.user || !session.user?.id) {
        return {
            message: "Unauthenticated request"
        }
    }

    const token = (Math.random() * 1000).toString()

    await prisma.$transaction(async (tx) => {
        await tx.onRampTransaction.create({
            data: {
                provider: provider,
                status: "Processing",
                startTime: new Date(),
                token: token,
                userId: Number(session?.user?.id),
                amount: amount * 100,
            },
        });

        await tx.balance.upsert({
            where: {
                userId: Number(session?.user?.id)
            },
            update: {}, // Don't update anything if balance exists
            create: {
                userId: Number(session?.user?.id),
                amount: 0,
                locked: 0,
            }
        });
    });

    return {
        message: "Done"
    }
}