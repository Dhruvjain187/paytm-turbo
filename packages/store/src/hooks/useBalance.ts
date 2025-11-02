import { useRecoilValue } from "recoil"
import { balanceAtom } from "@repo/store/balanceAtom";

export const useBalance = () => {
    const value = useRecoilValue(balanceAtom);
    return value;
}

// export const useBalance = () => {
//     // const value = useRecoilValue(balanceAtom);
//     const [balance, setBalance] = useRecoilState<number>(balanceAtom);
//     setBalance(1000);
//     return balance;
// }