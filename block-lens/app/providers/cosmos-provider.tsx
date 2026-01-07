"use client"
import React from "react"
import { ChainProvider } from "@cosmos-kit/react"
import { zigChain, zigAssetList } from "@/config/zig.config"
import { wallets as leapWallets } from "@cosmos-kit/leap"
import { wallets as keplrWallets } from "@cosmos-kit/keplr"
import "@interchain-ui/react/styles"



const PROJECT_ID = process.env.NEXT_PUBLIC_WC_PROJECT_ID ?? "ID"
export function Provider({ children }: { children: React.ReactNode }) {
    return (
        <ChainProvider

            chains={[zigChain as any]}
            assetLists={[zigAssetList as any]}
            wallets={[...leapWallets as any, ...keplrWallets as any]}
            throwErrors ={false}
            endpointOptions={{
                isLazy: true,
                endpoints: {
                [zigChain.chain_name]: {
                    rpc: zigChain.apis.rpc.map((r) => r.address),
                    rest: zigChain.apis.rest.map((r) => r.address),
                    isLazy: true,
                },
                },
            }}
            walletConnectOptions={{
                signClient: {
                projectId: PROJECT_ID,
                relayUrl: "wss://relay.walletconnect.com",
                metadata: {
                    name: "Zigchain DEX",
                    description: "Zigchain Decentralized Exchange",
                    url: "https://degenterminal.com/",
                    icons: ["https://www.cryptocomics.cc/assets/logo-BIVGl_Zz.svg"],
                },
                },
            }}
            >

            {children}
        </ChainProvider>
    )
}
