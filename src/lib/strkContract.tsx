// lib/strkContract.ts
import { RpcProvider, Contract, type AccountInterface } from 'starknet';

const nodeUrl = process.env.NEXT_PUBLIC_PROVIDER_URL;
const STRK_ADDRESS = process.env.NEXT_PUBLIC_STRK_ADDRESS;

let provider: RpcProvider | null = null;
let abiCache: any[] | null = null;

const getProvider = () => {
  if (!nodeUrl || !STRK_ADDRESS) {
    throw new Error(
      'Missing NEXT_PUBLIC_PROVIDER_URL or NEXT_PUBLIC_STRK_ADDRESS in your env.'
    );
  }
  return (provider ??= new RpcProvider({ nodeUrl }));
};

const getAbi = async () => {
  if (abiCache) return abiCache;
  const { abi } = await getProvider().getClassAt(STRK_ADDRESS!);
  if (!abi || !Array.isArray(abi)) {
    throw new Error(`No valid ABI found for contract: ${STRK_ADDRESS}`);
  }
  return (abiCache = abi);
};

// Read-only contract (balanceOf, etc.)
export const getContract = async (): Promise<Contract> =>
  new Contract({
    abi: await getAbi(),
    address: STRK_ADDRESS!,
    providerOrAccount: getProvider(),
  });

// Contract that can send transactions (transfer, approve, etc.)
export const getContractWithAccount = async (
  account: AccountInterface
): Promise<Contract> =>
  new Contract({
    abi: await getAbi(),
    address: STRK_ADDRESS!,
    providerOrAccount: account,
  });
