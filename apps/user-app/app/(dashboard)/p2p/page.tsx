import { SendCard } from "../../../components/Sendcard"
import { getServerSession } from "next-auth";
import prisma from "@repo/db/client";
import { authOptions } from "../../lib/auth";
import { P2PTransactions } from "../../../components/P2PTransactions";

async function p2pTransfer() {
    const session = await getServerSession(authOptions);
    const txns = await prisma.user.findFirst({
        where: {
            id: Number(session?.user?.id)
        },
        select: {
            id: true,
            sentTransfer: true,
            recievedTransfer: true
        }
    });
    return txns
}

export default async function () {
    const data = await p2pTransfer()
    const sendData = data?.sentTransfer!!
    const recievedData = data?.recievedTransfer!!

    return (<div className="w-screen">
        <div className="text-4xl text-[#6a51a6] pt-8 mb-8 font-bold">
            P2P Transaction
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 p-4">
            <div>
                <SendCard />
            </div>
            <div>
                <div >
                    <P2PTransactions sendMoney={sendData} recievedMoney={recievedData} />
                </div>
            </div>
        </div>
    </div>
    )
}