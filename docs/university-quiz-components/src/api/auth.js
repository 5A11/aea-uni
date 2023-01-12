export function getFetchWalletApi() {
  return window.fetchBrowserWallet;
}

export function isFetchWalletInstalled() {
  return getFetchWalletApi() !== undefined;
}
