"use client";

import { useMiniKit } from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";

export function FrameHeader() {
  const { context } = useMiniKit();

  return (
    <header className="flex justify-between items-center mb-6 h-12">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
          <span className="text-white font-bold text-sm">SM</span>
        </div>
        <div>
          <h1 className="text-xl font-semibold text-text-primary">SkillMatch AI</h1>
          <p className="text-sm text-text-secondary">Find niche tech talent</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Wallet className="z-10">
          <ConnectWallet>
            <div className="flex items-center space-x-2 bg-surface px-3 py-2 rounded-md border border-white/10">
              <Avatar className="w-6 h-6" />
              <Name className="text-text-primary text-sm" />
            </div>
          </ConnectWallet>
          <WalletDropdown>
            <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
              <Avatar />
              <Name />
              <Address />
              <EthBalance />
            </Identity>
            <WalletDropdownDisconnect />
          </WalletDropdown>
        </Wallet>
      </div>
    </header>
  );
}
