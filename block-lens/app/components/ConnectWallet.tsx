"use client"

import { useChain } from "@cosmos-kit/react";
import { WalletMinimal } from 'lucide-react'


export default function ConnectWallet() {
    const { connect, disconnect, status, address } = useChain("zigchain-1");
    if  (status === "Connected"){
        return (        
            <button className="hover:bg-green-500 bg-green-300 text-white px-4 py-2 rounded" onClick={() => disconnect()}> {address ? address : "Connect Wallet"}</button>
        );
    }

    if (status === "Connecting"){
        return (
            <button disabled className="bg-red-900 text-white px-4 py-2 rounded">
                Connecting
            </button>
        );
    }

    
    return (
        <button onClick={() => connect()} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-800">
            Connect Wallet
        </button>
    );


}