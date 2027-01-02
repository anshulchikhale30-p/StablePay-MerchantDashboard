import { createStorage, http } from "wagmi"
import { mainnet, sepolia } from "wagmi/chains"
import { createWalletLinkConfig } from "@stability-nexus/walletlink"

const safeLocalStorage = {
  getItem(key: string) {
    try {
      return window.localStorage.getItem(key)
    } catch {
      return null
    }
  },
  setItem(key: string, value: string) {
    try {
      window.localStorage.setItem(key, value)
    } catch {}
  },
  removeItem(key: string) {
    try {
      window.localStorage.removeItem(key)
    } catch {}
  },
}

export const config = createWalletLinkConfig({
  chains: [mainnet, sepolia],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
  ssr: true,
  storage: createStorage({
    storage: typeof window !== "undefined" ? safeLocalStorage : undefined,
  }),
})
