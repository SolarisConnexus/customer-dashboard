// lib/stcContract.ts
import { RpcProvider, Contract, type AccountInterface } from 'starknet';

const nodeUrl = process.env.NEXT_PUBLIC_PROVIDER_URL;
const SCT_ADDRESS = process.env.NEXT_PUBLIC_STC_ADDRESS;

let provider: RpcProvider | null = null;
let abiCache: any[] | null = null;

const getProvider = (): RpcProvider => {
  if (!nodeUrl || !SCT_ADDRESS) {
    throw new Error(
      'Missing NEXT_PUBLIC_PROVIDER_URL or NEXT_PUBLIC_STC_ADDRESS in your env.'
    );
  }
  return (provider ??= new RpcProvider({ nodeUrl }));
};

const getAbi = async (): Promise<any[]> => {
  if (abiCache) return abiCache;

  const { abi } = await getProvider().getClassAt(SCT_ADDRESS!);
  if (!abi || !Array.isArray(abi)) {
    throw new Error(`No valid ABI found for contract: ${SCT_ADDRESS}`);
  }
  return (abiCache = abi);
};

// Read-only contract (balanceOf, etc.)
export const getSctContract = async (): Promise<Contract> =>
  new Contract({
    abi: await getAbi(),
    address: SCT_ADDRESS!,
    providerOrAccount: getProvider(),
  });
// Read-only contract (balanceOf, etc.)
export const getContract = async (): Promise<Contract> =>
  new Contract({
    abi: await getAbi(),
    address: SCT_ADDRESS!,
    providerOrAccount: getProvider(),
  });
// Contract that can send transactions
export const getSctContractWithAccount = async (
  account: AccountInterface
): Promise<Contract> =>
  new Contract({
    abi: await getAbi(),
    address: SCT_ADDRESS!,
    providerOrAccount: account,
  });
